export default function Input({
  value,
  onChange,
  placeholder = "",
  className = "",
}) {
  return (
    <Input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`border border-gray-300 rounded px-3 py-2 rounded ${className}`}
    />
  );
}
