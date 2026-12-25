import { useEffect, useState, type JSX } from "react";
import { useNavigate } from "react-router-dom";
import { Image, Folder, Heart, Clock, PlusCircle, Trash2 } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { albumService } from "@/services/albumService";
import { photoService } from "@/services/photoService";
import type { Photo, DashboardStats, ChartPoint } from "@/types";
import { getErrorMessage } from "@/utils/error";
import { formatDate, toDateKey } from "@/utils/format";

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalPhotos: 0,
    totalAlbums: 0,
    likedPhotos: 0,
    recentPhotos: 0,
  });

  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [recentPhotos, setRecentPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    const fetchDashboardData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [photosRes, likedRes, albumsRes] = await Promise.all([
          photoService.getAll({ page: 1, limit: 100 }),
          photoService.getAll({ like: true, page: 1, limit: 1 }),
          albumService.getAll({ page: 1, limit: 1 }),
        ]);

        if (ignore) return;

        const photos = photosRes.items;
        const todayKey = toDateKey(new Date().toISOString());
        const recentToday = photos.filter((p) => toDateKey(p.createdAt) === todayKey);

        const uploadsByDate = photos.reduce<Record<string, number>>((acc, photo) => {
          const key = toDateKey(photo.createdAt);
          if (!key) return acc;
          acc[key] = (acc[key] ?? 0) + 1;
          return acc;
        }, {});

        const chartPoints: ChartPoint[] = Object.entries(uploadsByDate)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([key, count]) => ({ date: formatDate(key), count }));

        const sortedRecentPhotos = [...photos]
          .sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
          .slice(0, 6);

        setStats({
          totalPhotos: photosRes.total,
          totalAlbums: albumsRes.total,
          likedPhotos:
            likedRes.total > 0 ? likedRes.total : photos.filter((p) => p.liked).length,
          recentPhotos: recentToday.length,
        });

        setChartData(chartPoints);
        setRecentPhotos(sortedRecentPhotos);
      } catch (err: unknown) {
        if (!ignore) {
          setError(getErrorMessage(err, "Không thể tải dữ liệu thống kê."));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    void fetchDashboardData();
    return () => {
      ignore = true;
    };
  }, [reloadTick]);

  if (loading) return <p className="text-sm text-gray-500">Đang tải dữ liệu...</p>;

  const statCards = [
    {
      title: "Tổng số ảnh",
      value: stats.totalPhotos,
      icon: <Image className="text-blue-500" />,
    },
    {
      title: "Tổng số album",
      value: stats.totalAlbums,
      icon: <Folder className="text-green-500" />,
    },
    {
      title: "Ảnh được thích",
      value: stats.likedPhotos,
      icon: <Heart className="text-pink-500" />,
    },
    {
      title: "Ảnh mới hôm nay",
      value: stats.recentPhotos,
      icon: <Clock className="text-orange-500" />,
    },
  ];

  const quickActions: { label: string; icon: JSX.Element; onClick: () => void }[] = [
    {
      label: "Tải ảnh mới",
      icon: <PlusCircle />,
      onClick: () => navigate("/upload"),
    },
    { label: "Quản lý ảnh", icon: <Image />, onClick: () => navigate("/admin/photos") },
    {
      label: "Quản lý album",
      icon: <Folder />,
      onClick: () => navigate("/admin/albums"),
    },
    {
      label: "Dọn ảnh rác",
      icon: <Trash2 />,
      onClick: () => alert("Chức năng đang phát triển..."),
    },
  ];

  return (
    <div className="space-y-10">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">📊 Trang tổng quan Admin</h2>

      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setReloadTick((t) => t + 1)}
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
          >
            Thử lại
          </button>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {statCards.map(({ title, value, icon }) => (
          <div
            key={title}
            className="flex flex-col items-center justify-center rounded-xl bg-white p-6 shadow transition hover:shadow-md"
          >
            {icon}
            <h3 className="mt-2 text-sm text-gray-600">{title}</h3>
            <p className="mt-1 text-xl font-semibold text-gray-800">{value}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-xl bg-white p-6 shadow">
        <h3 className="mb-4 text-lg font-semibold text-gray-700">
          📈 Lượng ảnh tải lên theo ngày
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Photos */}
      <div>
        <h3 className="mb-3 text-lg font-semibold text-gray-700">
          🖼 Ảnh mới tải lên gần đây
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {recentPhotos.map((photo) => (
            <img
              key={photo.id}
              src={photo.url}
              alt={photo.title}
              className="h-28 w-full rounded-lg object-cover transition hover:scale-105"
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-3 text-lg font-semibold text-gray-700">⚙️ Thao tác nhanh</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {quickActions.map(({ label, icon, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="flex flex-col items-center justify-center rounded-xl bg-white p-4 shadow transition hover:bg-blue-50 hover:shadow-md"
            >
              <div className="mb-2 text-blue-600">{icon}</div>
              <span className="text-sm font-medium text-gray-700">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
