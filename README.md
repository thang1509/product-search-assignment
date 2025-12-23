# Product Search Application

Autocomplete search component với product search page. Sử dụng React, TypeScript và Vite.

## Chạy thử

```bash
npm install
npm run dev
```

Mở `http://localhost:5173` để xem.

## Các tính năng đã làm

### 1. API Integration

- Product List API: `https://fakestoreapi.com/products` - lấy danh sách sản phẩm
- Autocomplete API: `https://dummyjson.com/products/search?q=<query>` - lấy suggestions
- Hiển thị title và price trong suggestions

### 2. Page UI

- Grid layout responsive (từ mobile đến desktop)
- Search input ở trên cùng
- Filter products theo title ở client-side
- Loading spinner khi fetch products
- Error state có nút retry
- Empty state khi không có sản phẩm

### 3. Autocomplete

#### Behavior
- Suggestions hiện sau khi gõ >= 2 ký tự
- Debounce 300ms (có thể config)
- Hiển thị tối đa 10 suggestions
- Click hoặc Enter để chọn suggestion:
  - Điền vào input
  - Filter products
  - Đóng dropdown
- Dropdown đóng khi:
  - Nhấn Esc
  - Click bên ngoài

#### Keyboard Navigation
- Arrow Up/Down: di chuyển giữa các suggestions
- Enter: chọn suggestion đang active
- Esc: đóng dropdown
- Tab: đóng dropdown và di chuyển focus bình thường
- Highlight và scroll vào view suggestion đang active

#### Async Correctness
- Dùng request ID để tránh race condition (response cũ không ghi đè response mới)
- Loading spinner trong dropdown khi fetch
- Error state trong dropdown có retry
- Chỉ update state từ request mới nhất

#### Performance
- Cache suggestions bằng Map (in-memory)
- Debounce 300ms để giảm API calls
- React.memo cho Autocomplete và ProductCard
- useMemo cho filtered products list
- useCallback cho event handlers
- Lazy loading cho images
- Tách component để tối ưu

### 4. Accessibility (ARIA)

Đã implement đầy đủ ARIA combobox pattern:
- role="combobox" trên input
- aria-expanded, aria-controls, aria-activedescendant
- role="listbox" và role="option" cho dropdown
- aria-selected cho option đang active
- Unique IDs cho các ARIA relationships
- aria-live cho loading/error states

Thêm:
- Semantic HTML (header, main, footer, article)
- Keyboard navigation đầy đủ
- Focus indicators rõ ràng
- Screen reader friendly

### 5. Error Handling

- Xử lý lỗi API với message dễ hiểu
- Nút retry khi lỗi
- Xử lý timeout
- Empty state handling

### 6. Responsive Design

- Mobile-first
- Breakpoints cho tablet và desktop
- Grid layout từ 1 đến 4 cột
- Touch-friendly cho mobile
- Font size 16px để tránh zoom trên iOS

### 7. Loading States

- Loading spinner full page khi fetch products
- Loading indicator trong dropdown
- Loading text cho screen reader

## Cấu trúc project

```
src/
├── components/
│   ├── Autocomplete.tsx       # Component autocomplete với ARIA
│   ├── Autocomplete.css
│   ├── ProductCard.tsx
│   └── ProductCard.css
├── hooks/
│   ├── useDebounce.ts         # Hook debounce
│   └── useAutocomplete.ts     # Hook autocomplete với cache
├── services/
│   └── api.ts                 # API functions
├── types/
│   └── index.ts               # TypeScript types
├── App.tsx
├── App.css
├── main.tsx
└── index.css
```

## Cách làm

1. Tách logic vào custom hooks (useDebounce, useAutocomplete)
2. Dùng TypeScript với strict typing
3. Tách component nhỏ để dễ maintain
4. Tối ưu performance: memo, cache, debounce
5. Implement ARIA đầy đủ
6. Xử lý error ở mọi level
7. Code rõ ràng, có comment

## Tech stack

- React 18 với hooks
- TypeScript
- Vite
- CSS3 (Grid, Flexbox)
- Fetch API

## Cài đặt

```bash
npm install
npm run dev      # Chạy dev server
npm run build    # Build production
npm run preview  # Preview build
npm run lint     # Lint code
```

## Testing Checklist

### Functional
- [ ] Products load từ API
- [ ] Search filter products theo title
- [ ] Autocomplete hiện sau 2+ ký tự
- [ ] Debounce hoạt động (không gọi API liên tục)
- [ ] Click suggestion điền input và filter
- [ ] Dropdown đóng khi Esc, Tab, click outside

### Keyboard
- [ ] Tab focus vào input
- [ ] Arrow up/down di chuyển suggestions
- [ ] Enter chọn suggestion
- [ ] Esc đóng dropdown
- [ ] Tab di chuyển focus bình thường

### Accessibility
- [ ] Screen reader đọc combobox role
- [ ] Active descendant được announce
- [ ] Loading/error states được announce
- [ ] Tất cả elements có thể dùng keyboard
- [ ] Focus visible trên mọi interactive elements

### Performance
- [ ] Suggestions được cache (check Network tab)
- [ ] Không re-render không cần thiết (dùng React DevTools)
- [ ] Debounce hoạt động (check timing trong Network tab)
- [ ] Images lazy load
- [ ] Scroll và animation mượt

### Error
- [ ] Network error hiện error state
- [ ] Nút retry hoạt động
- [ ] Stale results không ghi đè kết quả mới (gõ nhanh)
- [ ] Empty search hiện tất cả products

## Một số điểm chính

### Xử lý race condition

Dùng request ID để tránh response cũ ghi đè response mới:

```typescript
const requestIdRef = useRef(0);
const currentRequestId = ++requestIdRef.current;

// ... sau khi fetch
if (currentRequestId === requestIdRef.current) {
  // Chỉ update nếu đây vẫn là request mới nhất
  setSuggestions(fetchedSuggestions);
}
```

### Cache

Dùng Map để cache suggestions:

```typescript
const suggestionCache = new Map<string, Suggestion[]>();

// Check cache trước khi fetch
if (suggestionCache.has(searchQuery)) {
  setSuggestions(suggestionCache.get(searchQuery)!);
  return;
}
```

### ARIA

Implement đầy đủ combobox pattern theo WAI-ARIA:
- Các roles đúng (combobox, listbox, option)
- aria-expanded update động
- aria-activedescendant cho option active
- Unique IDs cho ARIA relationships
- Live regions cho dynamic content

## Checklist requirements

| Requirement | Status | Notes |
|------------|--------|-------|
| Product List API | ✅ | fakestoreapi.com |
| Autocomplete API | ✅ | dummyjson.com |
| Responsive Grid | ✅ | Mobile to desktop |
| Search Filter | ✅ | Client-side |
| Loading States | ✅ | Products & suggestions |
| Error States | ✅ | Có retry |
| Suggestions 2+ chars | ✅ | Config được |
| Debounce 250-400ms | ✅ | 300ms |
| Max 10 suggestions | ✅ | API limit 10 |
| Click/Enter select | ✅ | Cả 2 |
| Dropdown close | ✅ | Esc, outside, Tab |
| Keyboard nav | ✅ | ↑↓EnterEscTab |
| Async correctness | ✅ | Request ID pattern |
| Caching | ✅ | In-memory Map |
| Performance | ✅ | Memo, callback, cache |
| ARIA | ✅ | Full combobox pattern |
| React + TS | ✅ | React 18 + TypeScript |

## Notes

- Đã implement đầy đủ theo requirements
- Code có error handling
- TypeScript đầy đủ
- Không dùng UI library, tự implement
- Mobile-first responsive
- Có accessibility support

---

**Thời gian làm**: ~2-3 ngày  
**Số dòng code**: ~1000+  
**Components**: 2 components chính + 2 custom hooks  
**Testing**: Manual testing checklist
