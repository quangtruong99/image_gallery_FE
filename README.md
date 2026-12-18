# 📸 Image Gallery Frontend

**Image Gallery Frontend** là một dự án React + TypeScript mô phỏng một ứng dụng quản lý ảnh trực tuyến.  
Người dùng có thể **xem, tìm kiếm, yêu thích, upload ảnh và xem chi tiết ảnh** thông qua giao diện hiện đại, responsive, và có chế độ tối (dark mode).

---

## 🚀 Công nghệ sử dụng

| Công nghệ                 | Mục đích                                                   |
| ------------------------- | ---------------------------------------------------------- |
| ⚛️ **React + TypeScript** | Xây dựng UI component-based, có type safety                |
| 🎨 **Tailwind CSS**       | Tạo giao diện nhanh, responsive                            |
| 🧭 **React Router DOM**   | Quản lý định tuyến giữa các trang                          |
| 💡 **Context API**        | Chia sẻ dữ liệu toàn cục (search keyword, user info, v.v.) |
| 🖼️ **Lucide-react**       | Icon hiện đại, nhẹ                                         |
| 💾 **LocalStorage**       | Lưu tạm dữ liệu yêu thích & mock upload                    |
| 🌗 **Dark/Light Mode**    | Tùy chọn giao diện người dùng                              |

---

## 📁 Cấu trúc thư mục

```bash
IMAGE-GALLERY-FRONTEND/
│
├── public/                      # Static assets
├── src/
│   ├── api/                     # API mock / gọi backend (chưa triển khai)
│   ├── assets/                  # Ảnh, icon tĩnh
│   ├── components/              # Component UI tái sử dụng
│   │   ├── Header.tsx           # Header (logo, nav, search, dark mode)
│   │   ├── Navbar.tsx           # Thanh điều hướng (mobile)
│   │   ├── ImageGrid.tsx        # Lưới ảnh chính
│   │   ├── PhotoCard.tsx        # Thẻ ảnh (ảnh + title + like)
│   │   ├── PhotoDialog.tsx      # Popup chi tiết ảnh
│   │   ├── UploadForm.tsx       # Form upload (mock)
│   │   └── Favorites.tsx        # Hiển thị ảnh yêu thích
│   │
│   ├── context/
│   │   └── SearchContext.tsx    # Context lưu keyword search
│   │
│   ├── pages/                   # Các trang chính của website
│   │   ├── Home.tsx             # Trang chủ (gallery ảnh)
│   │   ├── Albums.tsx           # Danh sách album
│   │   ├── Album.tsx            # Chi tiết album
│   │   ├── Upload.tsx           # Upload ảnh
│   │   └── Favorites.tsx        # Trang ảnh yêu thích
│   │
│   ├── types/
│   │   └── index.ts             # Định nghĩa các type dùng chung
│   │
│   ├── App.tsx                  # Root component, định tuyến router
│   ├── main.tsx                 # Entry point render React
│   ├──
```
