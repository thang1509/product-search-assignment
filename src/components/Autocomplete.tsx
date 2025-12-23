import { useState, useRef, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { useAutocomplete } from "../hooks/useAutocomplete";
import "./Autocomplete.css";

interface AutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSelect: (value: string) => void;
  placeholder?: string;
}

export function Autocomplete({
  value,
  onChange,
  onSelect,
  placeholder = "Search products...",
}: AutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounce search query
  const debouncedQuery = useDebounce(value, 400);

  // Fetch suggestions
  const { suggestions, loading, error, retry } = useAutocomplete(
    debouncedQuery,
    2
  );

  // Tạo unique IDs cho ARIA
  const [comboboxId] = useState(() => `search-${Date.now()}`);
  const [listboxId] = useState(() => `suggestions-${Date.now()}`);

  // Hiện dropdown khi có suggestions/loading/error
  const shouldShowDropdown =
    isOpen && (suggestions.length > 0 || loading || error);

  // Xử lý thay đổi input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);

    if (newValue.length >= 2) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  // Xử lý chọn suggestion
  const handleSelect = (suggestion: string) => {
    onSelect(suggestion);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  // Xử lý keyboard
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!shouldShowDropdown) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;

      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;

      case "Enter":
        e.preventDefault();
        if (activeIndex >= 0 && suggestions[activeIndex]) {
          handleSelect(suggestions[activeIndex].title);
        }
        break;

      case "Escape":
        setIsOpen(false);
        setActiveIndex(-1);
        break;

      case "Tab":
        setIsOpen(false);
        break;
    }
  };

  // Auto scroll khi navigate bằng keyboard
  useEffect(() => {
    if (activeIndex >= 0 && dropdownRef.current) {
      const activeItem = dropdownRef.current.querySelector(
        `#${listboxId}-${activeIndex}`
      );
      activeItem?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, listboxId]);

  // Click outside để đóng dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="autocomplete" ref={dropdownRef}>
      <div className="autocomplete-input-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => value.length >= 2 && setIsOpen(true)}
          placeholder={placeholder}
          className="autocomplete-input"
          // ARIA attributes
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={!!shouldShowDropdown}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          aria-activedescendant={
            activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined
          }
          id={comboboxId}
        />

        {loading && (
          <div className="autocomplete-spinner">
            <span className="spinner"></span>
          </div>
        )}
      </div>

      {shouldShowDropdown && (
        <ul
          className="autocomplete-dropdown"
          role="listbox"
          id={listboxId}
          aria-label="Search suggestions">
          {error ? (
            <li className="autocomplete-error" role="alert">
              <div className="error-message">{error}</div>
              <button onClick={retry} className="retry-button">
                Thử lại
              </button>
            </li>
          ) : loading ? (
            <li className="autocomplete-loading" role="status">
              Đang tải...
            </li>
          ) : suggestions.length === 0 ? (
            <li className="autocomplete-empty">Không tìm thấy kết quả</li>
          ) : (
            suggestions.map((suggestion, index) => (
              <li
                key={suggestion.id}
                id={`${listboxId}-${index}`}
                className={`autocomplete-item ${
                  index === activeIndex ? "active" : ""
                }`}
                role="option"
                aria-selected={index === activeIndex}
                onClick={() => handleSelect(suggestion.title)}
                onMouseEnter={() => setActiveIndex(index)}>
                <div className="suggestion-content">
                  <span className="suggestion-title">{suggestion.title}</span>
                  <span className="suggestion-price">${suggestion.price}</span>
                </div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
