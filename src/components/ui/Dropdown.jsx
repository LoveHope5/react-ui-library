import { useState } from "react";
export default function Dropdown({ options = [], onSelect, className = "" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleSelect = (option) => {
    setSelectedOption(option);
    onSelect(option);
    setIsOpen(false);
  };
  return (
    <div className={`relative inline-block ${className}`}>
      <button
        className="border border-gray-300 rounded px-3 py-2 bg-white w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedOption ? selectedOption.label : "Select an option"}
      </button>
      {isOpen && (
        <ul className="absolute border rounded mt-1 w-full bg-white border border-gray-300 rounded shadow-lg z-10">
          {options.map((option, i) => (
            <li
              key={i}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
