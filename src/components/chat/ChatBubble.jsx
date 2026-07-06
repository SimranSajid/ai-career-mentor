import ReactMarkdown from "react-markdown"
import { Copy, RefreshCw, ThumbsUp, ThumbsDown, Check } from "lucide-react"
import { useState } from "react"

function ChatBubble({ sender, text, onRegenerate }) {
  const isUser = sender === "user"
  const [copied, setCopied] = useState(false)
  const [liked, setLiked] = useState(null)

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[75%] rounded-xl2 px-4 py-3 text-sm md:text-base leading-relaxed
          ${isUser
            ? "bg-accent text-light rounded-br-none"
            : "bg-white/5 border border-white/10 text-light rounded-bl-none"
          }`}
      >
        {isUser ? (
          text
        ) : (
          <div className="prose prose-invert prose-sm md:prose-base max-w-none
                           prose-p:my-1 prose-ul:my-1 prose-ol:my-1">
            <ReactMarkdown>{text}</ReactMarkdown>
          </div>
        )}
      </div>

      {!isUser && (
        <div className="flex items-center gap-1 mt-1.5 px-1">
          <button
            onClick={handleCopy}
            title="Copy"
            className="p-1.5 text-gray-500 hover:text-light hover:bg-white/5 rounded-lg transition-colors duration-200"
          >
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
          </button>

          <button
            onClick={onRegenerate}
            title="Regenerate"
            className="p-1.5 text-gray-500 hover:text-light hover:bg-white/5 rounded-lg transition-colors duration-200"
          >
            <RefreshCw size={14} />
          </button>

          <button
            onClick={() => setLiked(liked === "up" ? null : "up")}
            title="Good response"
            className={`p-1.5 rounded-lg transition-colors duration-200 hover:bg-white/5
              ${liked === "up" ? "text-green-500" : "text-gray-500 hover:text-light"}`}
          >
            <ThumbsUp size={14} />
          </button>

          <button
            onClick={() => setLiked(liked === "down" ? null : "down")}
            title="Bad response"
            className={`p-1.5 rounded-lg transition-colors duration-200 hover:bg-white/5
              ${liked === "down" ? "text-red-500" : "text-gray-500 hover:text-light"}`}
          >
            <ThumbsDown size={14} />
          </button>
        </div>
      )}
    </div>
  )
}

export default ChatBubble