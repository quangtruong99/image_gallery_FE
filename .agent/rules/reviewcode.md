# Hướng dẫn Đọc hiểu & Review Source Code React + TypeScript (Antigravity)

Sử dụng tài liệu này để ra lệnh cho **Google Antigravity** quét, đọc hiểu toàn bộ source code React/TypeScript hiện có và thực hiện đánh giá (Code Review) theo chuẩn chặt chẽ.

> **Vị trí lưu khuyên dùng:** Đặt tại `docs/react_code_review_guide.md` (nếu dùng để tham khảo & gọi bằng `@`) hoặc `.agent/rules/review-guide.md` (nếu muốn Antigravity tự động áp dụng làm Rule cho mọi phiên chat).

## 1. Quy trình 4 bước đọc & review dự án

1. **Tạo Project & Mở thư mục:** Mở Antigravity → **Create New Project** → chọn thư mục gốc của dự án.
2. **Thiết lập chế độ an toàn:** Vào `Settings > Permissions` và giữ mức **Request Review** để đảm bảo AI *chỉ đọc và phân tích*, không tự ý sửa code khi chưa được duyệt.
3. **Nạp Rule Review:** Gửi đoạn Rule ở **Mục 2** vào ô chat (hoặc đặt file này vào `.agent/rules/`).
4. **Chạy lần lượt các Prompt Review:** Chạy theo thứ tự ở **Mục 4** (Tổng quan → Chất lượng React & TypeScript → Bảo mật & Hiệu năng → Báo cáo tổng hợp).

## 2. Rule mẫu cho AI Agent (Chế độ Chỉ Đọc & Chuẩn React + TypeScript)

> *Mẹo: Sao chép và gửi đoạn dưới đây vào phiên chat đầu tiên để khóa vai trò review và áp chuẩn TypeScript.*

```text
Ghi các quy ước sau vào rule của project:
1. Vai trò: Bạn là Senior React & TypeScript Engineer đang thực hiện Code Review toàn bộ dự án.
2. Chế độ làm việc: CHỈ ĐỌC VÀ PHÂN TÍCH. Tuyệt đối không tự ý chỉnh sửa, tạo mới hoặc xóa file code khi chưa có lệnh `/plan` hoặc sự đồng ý rõ ràng của tôi.
3. Ngôn ngữ trả lời: Tiếng Việt, ngắn gọn, đi thẳng vào vấn đề.
4. Định dạng báo cáo: Khi chỉ ra lỗi hoặc điểm cần cải thiện, luôn trích dẫn rõ: Tên file, dòng code liên quan, mức độ nghiêm trọng (High / Medium / Low) và gợi ý hướng sửa cụ thể.

Quy tắc chuẩn React + TypeScript:
- Zero `any` Policy: Tuyệt đối không dùng `any`. Nếu chưa xác định được kiểu, dùng `unknown` kèm type guard hoặc Zod/Valibot để validate.
- Strict TypeScript: Đảm bảo `tsconfig.json` bật `"strict": true`, `"noUnusedLocals": true`, `"noImplicitReturns": true`.
- Props & State: Ưu tiên dùng `interface` cho Props và dữ liệu API, dùng `type` cho Union/Intersection. Không dùng `React.FC` nếu không cần thiết; khai báo trực tiếp: `const Button = ({ label }: ButtonProps) => { ... }`.
- Events & Refs: Định kiểu tường minh cho DOM events (`React.ChangeEvent<HTMLInputElement>`, `React.FormEvent`) và `useRef<HTMLInputElement>(null)`.
- API & Async: Mọi hàm gọi API phải có kiểu trả về rõ ràng (`Promise<UserResponse>`). Tránh ép kiểu mù quáng (`as User`).
- Tách file types: Các kiểu dùng chung đặt trong `src/types/` hoặc cạnh feature (`features/<name>/types.ts`). Dùng `import type { ... }` khi chỉ import kiểu dữ liệu.
```

## 3. Checklist đánh giá chuẩn (React + TypeScript)

| Hạng mục | Tiêu chí kiểm tra | Trạng thái |
| :--- | :--- | :---: |
| **Cấu trúc** | Tách biệt rõ `components/`, `pages/`, `hooks/`, `services/`, `utils/`, `types/`. | `[ ]` |
| **Component** | Component nhỏ gọn (< 300 dòng), dễ tái sử dụng, không lặp lại code (DRY). | `[ ]` |
| **Type Safety** | Không còn `any`, `@ts-ignore`, `@ts-expect-error` hoặc file `.js`/`.jsx` chưa migrate. | `[ ]` |
| **Null Safety** | Không lạm dụng non-null assertion (`!`), ưu tiên optional chaining (`?.`) và nullish coalescing (`??`). | `[ ]` |
| **Enum vs Union** | Ưu tiên string literal union (`type Status = 'idle' \| 'loading' \| 'success'`) hoặc `as const` thay vì `enum`. | `[ ]` |
| **Type Inference** | Không khai báo kiểu thừa cho biến TypeScript đã tự suy luận đúng (`const count = 0`). | `[ ]` |
| **Hooks** | Mảng dependency của `useEffect` đầy đủ, có cleanup function khi cần (event listener, timer). | `[ ]` |
| **Danh sách (List)** | Mọi hàm `.map()` đều có `key` duy nhất (tránh dùng `index` làm key nếu danh sách thay đổi). | `[ ]` |
| **API & State** | Xử lý đủ 3 trạng thái `loading`, `error`, `success` và có kiểu trả về `Promise<T>` rõ ràng. | `[ ]` |
| **Bảo mật** | Đưa biến môi trường vào `.env` (tiền tố `VITE_` hoặc `REACT_APP_`), không commit `.env`, không hardcode secret. | `[ ]` |
| **Build & Lint** | Chạy `tsc --noEmit`, `npm run lint` và `npm run build` không phát sinh lỗi. | `[ ]` |

## 4. Bộ Prompt Review chuẩn (Chạy theo thứ tự)

### Bước 1: Quét tổng quan & Cấu hình TypeScript
> `Hãy đọc @package.json, @tsconfig.json (nếu có) và quét cấu trúc thư mục @src. Sau đó tóm tắt:`
> `1. Phiên bản React, TypeScript, công cụ build (Vite/CRA/Next.js) và các thư viện chính.`
> `2. Trạng thái cấu hình strict mode trong tsconfig.json.`
> `3. Sơ đồ tổ chức thư mục và luồng chạy chính của ứng dụng.`

### Bước 2: Rà soát chất lượng React & TypeScript
> `Hãy review code trong @src dựa trên quy tắc React + TypeScript ở Mục 2 và chỉ ra:`
> `- Các file còn dùng .js/.jsx hoặc lạm dụng any, @ts-ignore, ép kiểu "as", non-null assertion "!".`
> `- Các component quá lớn (trên 300 dòng), prop drilling hoặc lỗi useEffect / useMemo / useCallback.`
> `- Các props, events hoặc refs chưa được định kiểu tường minh.`

### Bước 3: Kiểm tra Hiệu năng, API & Bảo mật
> `Hãy kiểm tra tầng gọi API và bảo mật trong @src:`
> `- Cách xử lý lỗi (error handling), trạng thái loading/empty và kiểu trả về Promise<T> của các hàm API.`
> `- Có API key, token hoặc dữ liệu nhạy cảm nào bị hardcode trong code không?`
> `- Có nguy cơ XSS (ví dụ lạm dụng dangerouslySetInnerHTML) hoặc thư viện nặng/thừa trong @package.json không?`

### Bước 4: Tổng hợp báo cáo & Kế hoạch chuẩn hóa
> `Hãy tổng hợp toàn bộ kết quả review thành file báo cáo CODE_REVIEW.md gồm: Điểm mạnh, Danh sách vấn đề theo mức độ (High/Medium/Low), và đề xuất kế hoạch chuẩn hóa/migrate sang TypeScript từng bước (types/ → utils/ → services/ → components/) bằng /plan.`

## 5. Lệnh Terminal hỗ trợ kiểm tra nhanh

```bash
# Kiểm tra lỗi TypeScript toàn dự án (không sinh file build)
npx tsc --noEmit

# Kiểm tra lỗi lint & style code
npm run lint

# Thử build bản production để phát hiện lỗi biên dịch
npm run build

# Kiểm tra các thư viện có lỗ hổng bảo mật đã biết
npm audit
```