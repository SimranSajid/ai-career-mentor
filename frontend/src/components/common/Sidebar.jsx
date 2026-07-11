import { MessageSquarePlus, LayoutDashboard, Settings, Sparkles, X } from "lucide-react"
import { useNavigate } from "react-router-dom"

function Sidebar({ onClose }) {
  const navigate = useNavigate()

  return (
    <aside className="w-64 h-screen bg-white/5 border-r border-white/10 flex flex-col p-4 shrink-0">
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center gap-2">
          <Sparkles size={22} className="text-accent" />
          <span className="font-bold text-lg">AI Career Mentor</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden text-gray-400 hover:text-light">
            <X size={20} />
          </button>
        )}
      </div>

      <button className="flex items-center gap-2 bg-accent/10 hover:bg-accent/20 text-accent
                          rounded-xl2 px-4 py-3 mb-6 transition-colors duration-200">
        <MessageSquarePlus size={18} />
        <span className="text-sm font-medium">New Chat</span>
      </button>

      <div className="flex-1 overflow-y-auto">
        <p className="text-xs text-gray-500 uppercase tracking-wide px-2 mb-2">
          Previous Chats
        </p>
        <div className="flex flex-col gap-1">
          <button className="text-left text-sm text-gray-300 hover:bg-white/5 rounded-lg px-3 py-2 truncate">
            Career roadmap for SDE role
          </button>
          <button className="text-left text-sm text-gray-300 hover:bg-white/5 rounded-lg px-3 py-2 truncate">
            Resume feedback
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1 pt-4 border-t border-white/10">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-sm text-gray-300 hover:bg-white/5 rounded-lg px-3 py-2"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </button>
        <button className="flex items-center gap-2 text-sm text-gray-300 hover:bg-white/5 rounded-lg px-3 py-2">
          <Settings size={18} />
          Settings
        </button>
      </div>
    </aside>
  )
}

export default Sidebar