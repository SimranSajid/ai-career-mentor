import { useState, useRef, useEffect } from "react"
import { useLocation } from "react-router-dom"
import Sidebar from "../components/common/Sidebar"
import ChatBubble from "../components/chat/ChatBubble"
import TypingIndicator from "../components/chat/TypingIndicator"
import SuggestedChips from "../components/chat/SuggestedChips"
import MemoryPanel from "../components/chat/MemoryPanel"
import ProfileSummaryCard from "../components/chat/ProfileSummaryCard"
import { sendChatMessage, getProfileSummary } from "../mock/mockApi"
import { Send, Menu, Brain } from "lucide-react"

function Chat() {
  const location = useLocation()
  const profileId = location.state?.profileId

  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi! I'm your AI Career Mentor. Ask me anything about your career." },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showSidebar, setShowSidebar] = useState(false)
  const [showMemory, setShowMemory] = useState(false)
  const [profile, setProfile] = useState(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  useEffect(() => {
    if (!profileId) return

    getProfileSummary(profileId).then((data) => {
      setProfile(data)
    })
  }, [profileId])

  const sendMessage = async (text) => {
    if (text.trim() === "") return

    const userMessage = { sender: "user", text }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    try {
      const response = await sendChatMessage(text, messages, profileId)
      setIsTyping(false)
      setMessages((prev) => [...prev, { sender: "ai", text: response.text }])
    } catch (error) {
      setIsTyping(false)
      setMessages((prev) => [...prev, { sender: "ai", text: "Sorry, I couldn't process that — please check your connection and try again." }])
    }
  }

  const handleSend = () => sendMessage(input)
  const handleChipClick = (question) => sendMessage(question)

  const handleRegenerate = async (index) => {
    setIsTyping(true)
    setMessages((prev) => prev.slice(0, index))

    const response = await sendChatMessage("regenerate", messages, profileId)
    setIsTyping(false)
    setMessages((prev) => [...prev, { sender: "ai", text: response.text }])
  }

  const showChips = messages.length === 1 && !isTyping

  return (
    <div className="flex h-screen bg-night text-light relative overflow-hidden">
      <div className={`fixed md:static inset-y-0 left-0 z-30 transition-transform duration-300
                        ${showSidebar ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <Sidebar onClose={() => setShowSidebar(false)} />
      </div>

      {(showSidebar || showMemory) && (
        <div
          className="fixed inset-0 bg-black/60 z-20 md:hidden"
          onClick={() => { setShowSidebar(false); setShowMemory(false) }}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <div className="border-b border-white/10 px-4 md:px-6 py-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setShowSidebar(true)} className="md:hidden text-gray-300">
                <Menu size={22} />
              </button>
              <h2 className="font-semibold">Current Conversation</h2>
            </div>
            <button onClick={() => setShowMemory(true)} className="lg:hidden text-gray-300">
              <Brain size={22} />
            </button>
          </div>

          {profile && (
            <ProfileSummaryCard
              name={profile.name}
              targetRole={profile.targetRole}
              topSkills={profile.topSkills}
              completeness={profile.completeness}
            />
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 flex flex-col gap-4">
          {messages.map((msg, index) => (
            <ChatBubble
              key={index}
              sender={msg.sender}
              text={msg.text}
              onRegenerate={() => handleRegenerate(index)}
            />
          ))}

          {isTyping && <TypingIndicator />}

          {showChips && (
            <div className="mt-4">
              <SuggestedChips onSelect={handleChipClick} />
            </div>
          )}

          <div ref={scrollRef} />
        </div>

        <div className="border-t border-white/10 p-4 flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask your AI Career Mentor..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl2 px-4 py-3
                       text-light outline-none focus:border-accent transition-colors duration-200"
          />
          <button
            onClick={handleSend}
            className="bg-accent hover:bg-blue-600 text-light rounded-xl2 p-3
                       transition-colors duration-200"
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      <div className={`fixed lg:static inset-y-0 right-0 z-30 transition-transform duration-300
                        ${showMemory ? "translate-x-0" : "translate-x-full"} lg:translate-x-0`}>
        <MemoryPanel onClose={() => setShowMemory(false)} />
      </div>
    </div>
  )
}

export default Chat