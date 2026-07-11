function TextArea({ label, placeholder, value, onChange, rows = 5 }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="text-sm text-gray-300 font-medium">{label}</label>
      )}
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        className="bg-transparent border-2 border-gray-600 rounded-xl2 px-4 py-3
                   text-light outline-none transition-colors duration-300
                   placeholder:text-gray-500 focus:border-accent resize-none"
      />
    </div>
  )
}

export default TextArea