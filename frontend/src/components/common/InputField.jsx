function InputField({ label, placeholder, value, onChange, status = "neutral" }) {
  const statusStyles = {
    neutral: "border-gray-600 focus:border-accent",
    valid: "border-green-500",
    invalid: "border-red-500",
  }

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="text-sm text-gray-300 font-medium">{label}</label>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`bg-transparent border-2 rounded-xl2 px-4 py-3 text-light
                    outline-none transition-colors duration-300
                    placeholder:text-gray-500 ${statusStyles[status]}`}
      />
    </div>
  )
}

export default InputField