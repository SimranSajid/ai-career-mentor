const suggestions = [
  "What internships suit me?",
  "What skills should I learn?",
  "How can I improve my resume?",
  "Analyze my GitHub profile",
  "Suggest certifications",
  "Create a 3-month roadmap",
]

function SuggestedChips({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center px-4">
      {suggestions.map((question) => (
        <button
          key={question}
          onClick={() => onSelect(question)}
          className="bg-white/5 border border-white/10 hover:border-accent hover:bg-accent/10
                     text-sm text-gray-300 hover:text-light rounded-full px-4 py-2
                     transition-colors duration-200"
        >
          {question}
        </button>
      ))}
    </div>
  )
}

export default SuggestedChips