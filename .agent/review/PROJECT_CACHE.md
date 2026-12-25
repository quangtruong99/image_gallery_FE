# Project Cache — Kỷ Niệm (`image-gallery-frontend`)

> Cập nhật gần nhất: **2026-12-25** · Commit HEAD: `0bc9ec3 new ui` (kèm thay đổi chưa commit nếu có)
> Dùng file này làm **bộ nhớ nhanh** cho các phiên chat sau (gọi `@.agent/review/PROJECT_CACHE.md`) để tiếp tục phát triển mà không phải quét lại toàn bộ `src/`.

---

## 1. Tổng quan kỹ thuật & trạng thái kiểm tra

| Hạng mục | Giá trị |
| :--- | :--- |
| Tên ứng dụng | **Kỷ Niệm** — thư viện ảnh & cột mốc gia đình (SPA + PWA) |
| React / Vite | React **19.1**, Vite **7** (`@vitejs/plugin-react`), deploy Vercel (`vercel.json`) |
| TypeScript | **5.9** (`tsconfig.json` dùng references → `tsconfig.app.json` có `strict`, `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `verbatimModuleSyntax`, `noEmit`, alias `@/*` → `./src/*`) |
| Styling | Tailwind CSS **3.4** (`darkMode: "class"`), font **Lora** (`.font-serif`) |
| Router / HTTP | `react-router-dom` ^7.9, `axios` ^1.12 (chỉ dùng qua `src/services/http.ts`) |
| UI / Media | `@headlessui/react` (Dialog), `lucide-react`, `react-dropzone`, `recharts` (chỉ ở `Dashboard.tsx`) |
| Backend API | `VITE_API_URL` (fallback: `https://image-gallery-api-qc10.onrender.com`) |
| ESLint | Flat config (`eslint.config.js`), `ecmaVersion: 2022`, bật `no-explicit-any` và `consistent-type-imports` |

**Baseline chất lượng hiện tại (đã xác minh xanh):**
- `npx tsc -b --pretty false` → `exit 0`
- `npx eslint .` → `exit 0` (**0 error, 0 warning**)
- `npm run build` → `exit 0` (`dist/assets/index-*.js` ~790 KB; đã bỏ asset `icon-192.png` 5.2 MB bị bundle trùng)
- Số file `src/**/*.{ts,tsx}` > 300 dòng → **0** (file dài nhất: `Milestones.tsx` 285 dòng)
- Số chỗ dùng `any` / `as` (ngoài import alias) / `React.FC` / non-null `!` / `axios` trong UI / `.js` trong `src/` → **0**

---

## 2. Design System & Theme tokens

- **Font:** `Lora` (`.font-serif`) cho tiêu đề trang, modal, nhóm tháng.
- **Light mode:**
  - Nền trang: `#FAF9F7` · Card/Surface: `white` · Viền: `#ECE7E0` / `#E6E1DA`
  - Chữ chính: `#262421` · Chữ phụ: `#7A756E` / `#8A847C`
  - Nhấn: `#9A6B4C` (hover `#83583C`), `#C67D52` (tim/viền chọn)
- **Dark mode (`darkMode: "class"`):**
  - Nền trang: `#181614` · Card: `stone-900` · Input/khung media: `stone-950` · Viền: `stone-800` / `stone-700`
  - Chữ chính: `stone-100` · Chữ phụ: `stone-400`
  - Nhấn: `amber-300` / `#9A6B4C`
- **Điều khiển theme:** `src/context/ThemeContext.tsx` (`ThemeProvider`, `useTheme`), lưu `localStorage["kyniem-theme"]`, cập nhật class `.dark` trên `<html>` và `<meta name="theme-color">`. Có pre-paint script trong `index.html` chống chớp sáng khi F5.
- **Phạm vi Dark Mode:** áp dụng cho toàn bộ trang User; `/admin/*` giữ nền sáng.

---

## 3. Bản đồ thư mục `src/` (60 file code, mọi file ≤ 285 dòng)

```text
src/
├── main.tsx                     # (29) Entry: SW (PROD), ThemeProvider > SearchProvider > App
├── App.tsx                      # (72) Router, ẩn Header ở /admin, truyền darkMode → Milestones
├── index.css                    # (42) Tailwind + base theme (#FAF9F7/#181614, color-scheme) + font-serif
├── vite-env.d.ts                # (9)  Kiểu VITE_API_URL
├── config/api.ts                # (8)  API_URL (env + fallback)
├── layouts/AdminLayout.tsx      # (20) Khung /admin
├── context/
│   ├── ThemeContext.tsx         # (67) theme, darkMode, setTheme, toggleDarkMode (localStorage)
│   └── SearchContext.tsx        # (31) keyword, setKeyword
├── types/                       # Chỉ chứa type/interface (import type)
│   ├── index.ts                 # (5)  Barrel export type *
│   ├── photo.ts                 # (45) MediaType, PhotoDTO, Photo (id, createdAt ISO), PhotoUpdatePayload
│   ├── album.ts                 # (24) AlbumDTO, Album (name, type), AlbumCreatePayload, AlbumUpdatePayload
│   ├── milestone.ts             # (39) MilestoneMediaType, MilestoneMedia, Milestone, UpsertMilestonePayload, MilestoneMetaUpdate
│   ├── api.ts                   # (15) AsyncStatus, PageParams, Paginated<T>
│   └── dashboard.ts             # (11) DashboardStats, ChartPoint
├── utils/
│   ├── guards.ts                # (30) isRecord, asString, asOptionalString, asNumber, asBoolean, asStringArray
│   ├── media.ts                 # (22) detectMediaType, resolveVideoPoster (Cloudinary)
│   ├── error.ts                 # (23) getErrorMessage(err: unknown)
│   ├── format.ts                # (24) formatDate (vi-VN), toDateKey (YYYY-MM-DD), normalizeText (NFC)
│   ├── imageUpload.ts           # (61) compressImage (canvas → webp), uploadWithConcurrency
│   ├── download.ts              # (33) downloadMedia (fetch Blob → <a download>, fallback mở tab mới)
│   └── groupPhotos.ts           # (57) PhotoTypeFilter, GalleryViewMode, isPhotoVideo, extractTopTags, groupPhotosByMonth
├── services/                    # Mọi lời gọi API đi qua đây (http + unknown → mapper)
│   ├── http.ts                  # (7)  Axios instance (baseURL: `${API_URL}/api`, timeout: 30s)
│   ├── mappers.ts               # (157) toPhoto, toAlbum, toMilestoneMedia, toMilestone, toPaginated
│   ├── photoService.ts          # (83) getAll, deletePhoto, deleteMany, updatePhoto, toggleLike, uploadBatch
│   ├── albumService.ts          # (56) getAll, createAlbum, updateAlbum, deleteAlbum
│   └── milestoneService.ts      # (95) getAll, getByDate, upsert, updateMeta, deleteMedia, deleteMilestone
├── hooks/
│   ├── useGalleryFeed.ts        # (118) Infinite scroll, fetchPage, toggleLike, deleteManyPhotos
│   ├── useMilestones.ts         # (89) CRUD state cho Milestones
│   ├── useRevealOnScroll.ts     # (27) IntersectionObserver reveal animation
│   └── useTimelineSpine.ts      # (83) Thanh tiến trình cuộn cho trang Milestones
├── pages/
│   ├── Home.tsx                 # (282) "/"            — filter bar, Masonry / Theo tháng, infinite scroll, delete-many, Lightbox
│   ├── Albums.tsx               # (226) "/albums"      — lưới album, modal tạo album (tông ấm + dark)
│   ├── Album.tsx                # (183) "/albums/:id"  — phân trang server, like thật qua API, Lightbox
│   ├── Favorites.tsx            # (172) "/favorites"   — ảnh đã like, lọc từ khóa, Lightbox
│   ├── Upload.tsx               # (60)  "/upload"      — tab UploadForm | MilestoneUploadForm
│   ├── Milestones.tsx           # (285) "/milestones"  — timeline theo ngày, filter, edit modal, lightbox
│   └── admin/
│       ├── Dashboard.tsx        # (224) "/admin"        — thống kê theo total server + Recharts
│       ├── PhotoManager.tsx     # (171) "/admin/photos" — bảng ảnh, sửa/xóa
│       └── AlbumManager.tsx     # (125) "/admin/albums" — bảng album, đổi tên/xóa
└── components/
    ├── Header.tsx               # (284) Nav desktop/mobile, search, nút Dark Mode, user menu
    ├── ImageCard.tsx            # (150) Thẻ ảnh/video Masonry (light/dark, delete checkbox)
    ├── PhotoDialog.tsx          # (253) Lightbox: ←/→, swipe, double-click zoom, tags
    ├── PhotoDialogToolbar.tsx   # (123) Counter, Like, Zoom, Download, Delete/Confirm, Close
    ├── PhotoDialogThumbnails.tsx# (89)  Dải thumbnail mini cuộn ngang
    ├── UploadForm.tsx           # (253) Upload ảnh batch (nén WebP)
    ├── MilestoneUploadForm.tsx  # (284) Tạo/gộp milestone theo ngày (ảnh + video)
    ├── gallery/
    │   ├── GalleryFilterBar.tsx # (142) Pill lọc loại (Tất cả/Ảnh/Video/Yêu thích), Masonry ↔ Theo tháng, chip #tag
    │   └── PhotoMasonryGrid.tsx # (69)  Render lưới masonry hoặc nhóm theo Tháng/Năm
    ├── milestones/
    │   ├── MilestoneCard.tsx    # (204) Thẻ cột mốc + grid media highlight
    │   ├── MilestoneDateFilter.tsx # (79) Sticky filter theo ngày
    │   ├── MilestoneEditModal.tsx  # (80) Modal sửa tiêu đề/địa điểm/mô tả
    │   └── MilestoneLightbox.tsx   # (136) Lightbox riêng của milestone
    ├── upload/
    │   ├── TagInput.tsx             # (53) Input thêm/xóa tag
    │   ├── UploadProgressOverlay.tsx# (24) Overlay tiến trình upload
    │   ├── UploadResultModal.tsx    # (65) Popup kết quả upload
    │   └── MilestoneMediaList.tsx   # (78) Danh sách preview + caption riêng
    └── admin/
        ├── AdminHeader.tsx      # (24)
        ├── AdminSidebar.tsx     # (44)
        ├── AlbumTable.tsx       # (58)
        ├── PhotoEditModal.tsx   # (88)
        └── PhotoTable.tsx       # (80)
```

---

## 4. Quy ước bắt buộc khi sửa/thêm code

Theo [reviewcode.md](file:///d:/learnReactjs/image-gallery-frontend/.agent/rules/reviewcode.md):
- **Zero `any` Policy**, không `@ts-ignore`, không ép kiểu `as` mù, không lạm dụng `!`.
- **Không dùng `React.FC` / `FC`**; dùng `interface <Name>Props` và `const Comp = ({ ... }: CompProps) => {}`.
- **Dùng `import type`** khi chỉ import kiểu dữ liệu.
- **API:** không import `axios` trong `pages/` hoặc `components/`; mọi request đi qua `services/` (`http.get<unknown>` → `mappers.ts`), hàm trả về `Promise<T>` rõ ràng.
- **Date:** giữ `createdAt` dạng ISO string trong state/model; chỉ format khi hiển thị bằng `formatDate()`.
- **Component size:** giữ mọi file ≤ **300 dòng** (tách subcomponent hoặc custom hook khi lớn hơn).
- **Theme:** mọi UI mới ở khu vực User phải hỗ trợ tông ấm (`#FAF9F7`, `#9A6B4C`, `Lora`) và `dark:` (`#181614`, `stone-900`, `stone-800`, `amber-300`).
- **Verify sau mỗi đợt:** `npx tsc -b --pretty false` · `npx eslint .` · `npm run build`.

---

## 5. Đã hoàn thành

- **Chuẩn hóa React + TypeScript (Đợt 0 → Đợt 6):**
  - Sửa `tsconfig.json` & `tsconfig.app.json`, xóa 35 file `.js` biên dịch trong `src/`, cập nhật `.gitignore` & `eslint.config.js`.
  - Tách `src/types/`, bổ sung `guards`/`media`/`error` trong `src/utils/`, tạo `http.ts` + `mappers.ts` trong `src/services/`.
  - Chuyển toàn bộ UI sang `services/`, sửa lỗi logic: `Dashboard` lấy sai kiểu response, `PhotoManager` thiếu `id` + lỗi ưu tiên toán tử tags, `Album` đổi album không tải lại + nút Like không gọi API, các cảnh báo `exhaustive-deps`.
  - Chuyển `Favorites` vào `src/pages/`, đổi tên `ImageGrid` → `ImageCard`, bỏ toàn bộ `React.FC`, xóa dead code (`Navbar`, `PhotoGrid`, `PhotoCard`, `App.css`, `react.svg`).
  - Tách nhỏ `Milestones`, `UploadForm`, `MilestoneUploadForm` về dưới 300 dòng/file.
- **Nâng cấp UI & Tính năng mới (Đợt A → Đợt D):**
  - Bật Dark Mode thật toàn app (`ThemeContext` + `localStorage` + pre-paint script).
  - Làm sạch `index.html` (`Kỷ Niệm — Thư viện gia đình`, favicon SVG, sửa `/icon-192.png` bỏ asset 5.2 MB khỏi `dist/assets/`).
  - Đồng bộ tông màu ấm `#9A6B4C` + `Lora` + Dark Mode cho toàn bộ trang User.
  - Nâng cấp `PhotoDialog` (nút ♥ Like, Zoom 1×/1.85×, Tải xuống, Touch Swipe, `#tags`, dải thumbnail).
  - Thêm `GalleryFilterBar` (`Tất cả`/`Ảnh`/`Video`/`Yêu thích` + chip `#tag`) và chuyển kiểu xem `Masonry` ↔ `Theo tháng` trên `Home`.

---

## 6. Backlog / Ý tưởng tiếp theo (chưa làm)

1. **Mục 3 — Skeleton & Toast:** Masonry Skeleton khi tải trang; hệ thống Toast góc màn hình thay `alert`/`prompt`/`confirm` thô ở Admin (`AlbumManager`, `Dashboard`).
2. **Mục 4 — Cải thiện `UploadForm` & `Album`:**
   - `UploadForm.tsx`: lưới preview nhiều ảnh + xóa lẻ từng ảnh trước khi upload.
   - `Album.tsx`: hiện đang hardcode tiêu đề `id === "1" ? "Nature" : "Portraits"` → fetch/hiển thị tên album thật.
3. **Mục 6 — Cinema Slideshow:** chế độ trình chiếu tự động toàn màn hình (Play/Pause, tốc độ chuyển ảnh, hiệu ứng fade/zoom).
4. **Mục 7 — "Ngày này năm xưa" / Kỷ niệm ngẫu nhiên:** banner đầu trang `Home`.
5. **Tối ưu & Bảo mật:**
   - Gỡ 2 dependency không dùng: `npm uninstall react-icons react-intersection-observer`.
   - Code-split `/admin` (`React.lazy` cho `Dashboard` chứa `recharts`) để giảm dung lượng bundle chính.
   - Bổ sung xác thực / route guard cho `/admin/*` (khi backend hỗ trợ).
   - Mở rộng Dark Mode sang `/admin/*` nếu cần.
