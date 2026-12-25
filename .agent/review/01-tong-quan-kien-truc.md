# Bước 1 — Tổng quan & Bản đồ kiến trúc (image-gallery-frontend)

> [!NOTE]
> Đây là **ảnh chụp lịch sử trước khi refactor** (Đợt 0–6 & Đợt A–D). Để lấy trạng thái mới nhất của dự án (file map, theme tokens, quy ước, backlog), xem [PROJECT_CACHE.md](file:///d:/learnReactjs/image-gallery-frontend/.agent/review/PROJECT_CACHE.md).

> Ngày quét: 2026-12-25 · Commit HEAD: `b4e328a update ui` · Phạm vi: `package.json`, file cấu hình ở thư mục gốc, toàn bộ `src/`
> Tài liệu này là **bộ nhớ nền** cho các đợt review sau (Bước 2 → 4 trong `.agent/rules/reviewcode.md`). Khi code thay đổi lớn thì cập nhật lại file này.

---

## 1. Công nghệ & thư viện

| Hạng mục | Giá trị |
| :--- | :--- |
| React | **19.1** (`react`, `react-dom` ^19.1.1), bật `StrictMode` |
| Build tool | **Vite 7** + `@vitejs/plugin-react` (SPA, không phải Next/CRA) |
| Ngôn ngữ | **TypeScript 5.9** (`strict: true`) |
| Router | `react-router-dom` ^7.9 (`BrowserRouter`) |
| HTTP | `axios` ^1.12 (gọi trực tiếp, **không có instance/interceptor chung**) |
| Styling | Tailwind CSS 3.4 + PostCSS/Autoprefixer, font Lora (Google Fonts) |
| UI / Icon | `@headlessui/react` (Dialog), `lucide-react` |
| Upload | `react-dropzone` |
| Biểu đồ | `recharts` (chỉ dùng ở `pages/admin/Dashboard.tsx`) |
| Lint / Format | ESLint 9 flat config (`typescript-eslint`, `react-hooks`, `react-refresh`) — chỉ lint `**/*.{ts,tsx}`; Prettier + plugin Tailwind |
| Deploy | Vercel (`vercel.json` rewrite mọi path về `/index.html`) |
| PWA | `public/manifest.webmanifest`, `public/sw.js` (chỉ đăng ký SW ở môi trường PROD) |
| Backend | REST API, mặc định `https://image-gallery-api-qc10.onrender.com` (ghi đè bằng `VITE_API_URL`) |

**Thư viện khai báo nhưng không được import ở đâu trong `src/`:** `react-icons`, `react-intersection-observer` (Home tự dùng `IntersectionObserver` gốc).

**Alias:** `@` → `src/` (cấu hình trong `vite.config.ts` và `tsconfig.json`).

---

## 2. Sơ đồ thư mục `src/` & vai trò

```text
src/
├── main.tsx              # Entry point: đăng ký Service Worker (PROD), render <SearchProvider><App/></SearchProvider>
├── App.tsx               # Router + khai báo toàn bộ route, ẩn Header khi ở /admin
├── index.css             # Tailwind base/components/utilities
├── App.css               # (không được import ở đâu)
├── vite-env.d.ts         # Kiểu cho import.meta.env.VITE_API_URL
├── api/photos.js         # FILE RỖNG (0 byte) — tàn dư
├── assets/               # logo.png (dùng ở Header), react.svg (không dùng)
├── config/api.ts         # Tính API_URL từ VITE_API_URL, fallback URL Render hardcode
├── context/
│   └── SearchContext.tsx # Context toàn cục: { keyword, setKeyword } cho ô tìm kiếm ở Header
├── layouts/
│   └── AdminLayout.tsx   # Khung admin: AdminSidebar + AdminHeader + <Outlet/>
├── pages/                # Trang theo route (tự gọi API, tự giữ state)
│   ├── Home.tsx          # "/"            — lưới ảnh, infinite scroll, like, xóa nhiều
│   ├── Upload.tsx        # "/upload"      — 2 tab: UploadForm | MilestoneUploadForm
│   ├── Albums.tsx        # "/albums"      — danh sách album, modal tạo album
│   ├── Album.tsx         # "/albums/:id"  — ảnh trong 1 album (phân trang)
│   ├── Milestones.tsx    # "/milestones"  — timeline kỷ niệm (798 dòng, lớn nhất dự án)
│   └── admin/
│       ├── Dashboard.tsx     # "/admin"        — thống kê + biểu đồ recharts
│       ├── PhotoManager.tsx  # "/admin/photos" — bảng ảnh, sửa/xóa
│       └── AlbumManager.tsx  # "/admin/albums" — bảng album, đổi tên/xóa
├── components/           # Component UI (một số kiêm luôn gọi API)
│   ├── Header.tsx            # Thanh điều hướng + ô search (ghi vào SearchContext) + dark mode (state cục bộ)
│   ├── ImageGrid.tsx         # Thực chất export default `ImageCard` (1 thẻ ảnh/video) — tên file ≠ tên component
│   ├── PhotoDialog.tsx       # Dialog xem ảnh lớn, prev/next, xóa
│   ├── UploadForm.tsx        # Upload nhiều ảnh (nén + upload song song) vào album
│   ├── MilestoneUploadForm.tsx # Tạo/merge milestone theo ngày, ảnh + video
│   ├── Favorites.tsx         # Thực chất là PAGE "/favorites" nhưng nằm trong components/
│   ├── PhotoCard.tsx, PhotoGrid.tsx, Navbar.tsx  # KHÔNG được import ở đâu (dead code)
│   └── admin/  AdminHeader, AdminSidebar, AlbumTable, PhotoTable, PhotoEditModal
├── services/             # Lớp gọi API (chỉ được dùng một phần)
│   ├── photoService.ts       # getAll, deletePhoto, updatePhoto, toggleLike
│   ├── albumService.ts       # getAll, updateAlbum, deleteAlbum
│   └── milestoneService.ts   # getAll, getByDate, upsert (multipart + progress), updateMeta, deleteMedia, deleteMilestone (+ định nghĩa type Milestone)
├── types/
│   ├── index.ts          # Photo, Album (có `title`), DashboardStats, ChartPoint, PaginatedResponse
│   └── album.ts          # Album (có `name`) — TRÙNG TÊN, KHÁC SHAPE với types/index.ts
└── utils/
    ├── format.ts         # formatDate (vi-VN)
    └── imageUpload.ts    # compressImage (canvas → webp), uploadWithConcurrency
```

> [!WARNING]
> **Mỗi file `.ts/.tsx` đều có một file `.js` cùng tên bên cạnh** (35 file, đều được commit vào git, cùng timestamp `2026-12-19 00:26`). Đây là output của `tsc -b` do `tsconfig.json` gốc **không có `noEmit`** và không dùng `references`/`files: []`, nên `npm run build` sinh JS ngay trong `src/`.
> Nghiêm trọng hơn: thứ tự `resolve.extensions` mặc định của Vite là `.mjs, .js, .mts, .ts, .jsx, .tsx…` → các import không đuôi như `import App from "./App"` sẽ **ưu tiên file `.js` đã biên dịch** thay vì `.tsx`. Sửa `.tsx` mà chưa build lại có thể không thấy thay đổi. → Cần xử lý ở bước đề xuất (High).

---

## 3. Luồng chạy chính

```mermaid
flowchart TD
    A["index.html"] --> B["src/main.tsx"]
    B --> B1["Đăng ký /sw.js (chỉ PROD)"]
    B --> C["StrictMode > SearchProvider > App"]
    C --> D["BrowserRouter > AppRoutes"]
    D --> E{"pathname bắt đầu /admin?"}
    E -- "Không" --> F["Header + main > Routes"]
    E -- "Có" --> G["AdminLayout: Sidebar + AdminHeader + Outlet"]
    F --> H["/ → Home"]
    F --> I["/upload → Upload (UploadForm | MilestoneUploadForm)"]
    F --> J["/albums → Albums, /albums/:id → Album"]
    F --> K["/favorites → Favorites"]
    F --> L["/milestones → Milestones"]
    G --> M["index → Dashboard, photos → PhotoManager, albums → AlbumManager"]
    D --> N["* → Navigate('/')"]
```

**Chi tiết luồng tới trang chủ (`/` → `Home.tsx`):**
1. `AppRoutes` dùng `useLocation` → `window.scrollTo(0,0)` mỗi lần đổi path; render `Header` (không phải admin).
2. `Home` mount → `fetchPage(1,false)` gọi `axios.get(`${API_URL}/api/photos`, {page, limit})` **trực tiếp** (không qua `photoService`).
3. Chuẩn hóa dữ liệu bằng `convertData`: map `_id → id`, normalize NFC, **ghi đè `createdAt` bằng chuỗi đã format**.
4. Tính `hasMore` theo nhiều dạng response (`hasMore` / `totalPages` / `total` / độ dài trang) → backend trả shape không thống nhất.
5. `IntersectionObserver` trên `loaderRef` → load trang kế tiếp; dùng `fetchingRef`/`hasMoreRef` chống gọi trùng.
6. Like qua `photoService.toggleLike`; xóa nhiều qua `axios.post(.../api/photos/delete-many)` trực tiếp.
7. `keyword` từ `SearchContext` (được Header cập nhật) dùng để lọc ảnh.

**Không có:** xác thực/đăng nhập, route guard cho `/admin`, lazy loading route (`React.lazy`), Error Boundary, thư viện quản lý state/server-cache (Redux/Zustand/React Query).

---

## 4. Ghi chú nhanh cho các bước review sau (chưa đánh giá chi tiết)

| # | Quan sát | File | Dự kiến mức độ |
| :-- | :--- | :--- | :---: |
| 1 | File `.js` biên dịch nằm trong `src/` và được Vite ưu tiên resolve; `tsconfig.json` thiếu `noEmit` | `tsconfig.json`, `src/**/*.js` | High |
| 2 | `/admin/*` không có xác thực / bảo vệ route; API xóa/sửa gọi không kèm token | `App.tsx`, `services/*` | High |
| 3 | Gọi API lẫn lộn: nửa qua `services/`, nửa `axios` trực tiếp trong page/component (Home, Album, Albums, Favorites, Dashboard, UploadForm) | nhiều file | Medium |
| 4 | Hai interface `Album` khác shape (`title` vs `name`); `Photo.id` vs backend `_id` phải convert thủ công ở từng trang | `types/index.ts`, `types/album.ts` | Medium |
| 5 | Component quá lớn: `Milestones.tsx` 798 dòng, `UploadForm.tsx` 379, `MilestoneUploadForm.tsx` 368 | | Medium |
| 6 | Dead code: `Navbar`, `PhotoGrid`, `PhotoCard`, `api/photos.js` (rỗng), `App.css`, `assets/react.svg`; deps thừa `react-icons`, `react-intersection-observer` | | Low |
| 7 | Đặt tên/vị trí lệch: `ImageGrid.tsx` export `ImageCard`; `Favorites` là page nhưng ở `components/` | | Low |
| 8 | Fallback URL backend hardcode trong `config/api.ts` (không phải secret, nhưng nên đưa vào `.env`); `.gitignore` không chặn `.env` (chỉ `*.local`) | `config/api.ts`, `.gitignore` | Low |
| 9 | ESLint chỉ lint `ts/tsx`; `recharts` nặng được import tĩnh cho trang admin (nên lazy-load) | `eslint.config.js`, `Dashboard.tsx` | Low |
| 10 | Dark mode trong Header chỉ là state cục bộ, không lưu/không áp dụng toàn app | `Header.tsx` | Low |
| 11 | `index.html`: thẻ `viewport` khai báo 2 lần; `apple-touch-icon` trỏ `/public/icon-192.png` (sai — file public phục vụ ở `/icon-192.png`) | `index.html` | Low |

> Các mục trên chỉ là ghi nhận từ lần quét tổng quan; số dòng cụ thể và hướng sửa sẽ được xác nhận ở Bước 2–3.
