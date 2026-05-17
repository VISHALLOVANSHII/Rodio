import { useEffect, useId, useRef, useState } from "react";
import { HiChevronDown, HiCheck } from "react-icons/hi";

export default function CustomSelect({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  required,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const listId = useId();

  const selected = options.find((opt) => opt.id === value);
  const displayText = selected?.label ?? placeholder;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (optionId) => {
    onChange(optionId);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative mt-1">
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={label ? `${id}-label` : undefined}
        aria-controls={listId}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full min-h-[1.5rem] items-center justify-between gap-2 rounded-lg py-0.5 text-left text-sm transition ${
          open ? "text-gray-900" : selected ? "text-gray-900" : "text-gray-400"
        }`}
      >
        <span className="truncate">{displayText}</span>
        <HiChevronDown
          className={`shrink-0 text-base text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180 text-brand" : ""
          }`}
        />
      </button>

      {/* Hidden input for native form validation */}
      {required && (
        <input
          type="text"
          value={value}
          onChange={() => {}}
          required
          tabIndex={-1}
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          aria-hidden
        />
      )}

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-full z-[10001] mt-2 max-h-60 overflow-auto rounded-xl border border-gray-100 bg-white py-1.5 shadow-xl ring-1 ring-black/5"
        >
          {options.map((opt) => {
            const isSelected = opt.id === value;
            return (
              <li key={opt.id} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(opt.id)}
                  className={`flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm transition ${
                    isSelected
                      ? "bg-brand/10 font-semibold text-brand"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && (
                    <HiCheck className="shrink-0 text-base text-brand" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
