import {
  useState,
  useEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { borderRadius, spacing, colors } from "../../styles/tokens";
import type { DropdownProps, Option } from "./types";

export default function Dropdown({
  options = [],
  value = null,
  onChange,
  className = "",
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Sync internal state when parent passes value
  useEffect(() => {
    if (value) {
      const found = options.find((opt) => opt.value === value.value);
      setSelectedOption(found || null);
    }
  }, [value, options]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent | globalThis.MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleOptionClick = (option: Option) => {
    setSelectedOption(option);
    setIsOpen(false);
    onChange?.(option);
  };

  // Keyboard navigation
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
      setIsOpen(true);
      setHighlightIndex(0);
      return;
    }

    if (e.key === "Escape") {
      setIsOpen(false);
      return;
    }

    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      setHighlightIndex((prev) => (prev + 1) % options.length);
    }

    if (e.key === "ArrowUp") {
      setHighlightIndex((prev) => (prev <= 0 ? options.length - 1 : prev - 1));
    }

    if (e.key === "Enter" && highlightIndex >= 0) {
      const option = options[highlightIndex];
      handleOptionClick(option);
    }
  };

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        style={{
          padding: spacing.sm,
          borderRadius: borderRadius.sm,
          border: `1px solid ${colors.gray400}`,
          backgroundColor: colors.white,
          width: "100%",
          textAlign: "left",
        }}
      >
        {selectedOption ? selectedOption.label : "Select an option"}
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          role="listbox"
          tabIndex={-1}
          style={{
            position: "absolute",
            marginTop: spacing.xs,
            listStyle: "none",
            padding: 0,
            border: `1px solid ${colors.gray400}`,
            borderRadius: borderRadius.sm,
            backgroundColor: colors.white,
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            zIndex: 1000,
            width: "100%",
            maxHeight: "200px",
            overflowY: "auto",
            opacity: isOpen ? 1 : 0,
            transition: "opacity 0.15s ease-in-out",
          }}
        >
          {options.map((option, index) => {
            const isSelected = selectedOption?.value === option.value;
            const isHighlighted = index === highlightIndex;

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleOptionClick(option)}
                onMouseEnter={() => setHighlightIndex(index)}
                style={{
                  padding: spacing.sm,
                  cursor: "pointer",
                  backgroundColor: isHighlighted
                    ? colors.gray100
                    : isSelected
                    ? colors.gray200
                    : colors.white,
                  borderBottom: `1px solid ${colors.gray200}`,
                }}
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
