import { FileText, Award, Code2, User, CheckCircle2, X } from "lucide-react"

const memorySources = [
  { label: "Resume", icon: FileText },
  { label: "Certificates", icon: Award },
  { label: "GitHub", icon: Code2 },
  { label: "LinkedIn", icon: User },
]

function MemoryPanel({ onClose }) {
  return (
    <aside className="w-72 h-screen border-l border-white/10 bg-white/5 p-5 flex flex-col gap-6 shrink-0">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
          Career Memory
        </h3>
        {onClose && (
          <button onClick={onClose} className="md:hidden text-gray-400 hover:text-light">
            <X size={20} />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 -mt-2">
        {memorySources.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center justify-between bg-white/5 border border-white/10
                       rounded-xl2 px-3 py-2.5"
          >
            <div className="flex items-center gap-2 text-sm text-gray-200">
              <Icon size={16} className="text-accent" />
              {label}
            </div>
            <CheckCircle2 size={16} className="text-green-500" />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20
                       rounded-xl2 px-3 py-2.5 text-sm text-green-400">
        <CheckCircle2 size={16} />
        Memory Status: Synced
      </div>
    </aside>
  )
}

export default MemoryPanel