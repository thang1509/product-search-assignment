import { useState, useEffect, useRef } from 'react';
import { fetchSuggestions } from '../services/api';
import type { Suggestion } from '../types';

// Cache đơn giản để lưu kết quả tìm kiếm
const cache = new Map<string, Suggestion[]>();

export function useAutocomplete(query: string, minChars: number = 2) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Dùng để track request mới nhất (tránh race condition)
  const latestRequestId = useRef(0);

  useEffect(() => {
    // Reset nếu query quá ngắn
    if (!query || query.length < minChars) {
      setSuggestions([]);
      setError(null);
      return;
    }

    // Kiểm tra cache trước
    if (cache.has(query)) {
      setSuggestions(cache.get(query)!);
      return;
    }

    // Tạo ID cho request này
    const requestId = ++latestRequestId.current;
    
    // Gọi API
    const fetchData = async () => {
        setLoading(true);
        setError(null);
  
        try {
          const response = await fetchSuggestions(query);
          
          // Chỉ update nếu đây vẫn là request mới nhất
          if (requestId === latestRequestId.current) {
            setSuggestions(response.products);
            cache.set(query, response.products); // Lưu vào cache
          }
        } catch (err) {
          if (requestId === latestRequestId.current) {
            setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
            setSuggestions([]);
          }
        } finally {
          if (requestId === latestRequestId.current) {
            setLoading(false);
          }
        }
      };
  
  

    fetchData();
  }, [query, minChars]);

  // Hàm retry khi có lỗi
  const retry = () => {
    cache.delete(query); // Xóa cache cũ
    latestRequestId.current++; // Tạo request mới
  };

  return { suggestions, loading, error, retry };
}
