function PrimaryButton({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-accent text-light font-semibold px-6 py-3 rounded-xl2
                 hover:shadow-[0_0_20px_rgba(37,99,235,0.6)]
                 transition-all duration-300 cursor-pointer"
    >
      {children}
    </button>
  )
}

export default PrimaryButton