import { useState } from "react"
import InputField from "../common/InputField"

function GitHubCard({ onDataChange }) {
  const [username, setUsername] = useState("")
  const [url, setUrl] = useState("")

  const isValid = url.startsWith("https://github.com/")
  const status = url === "" ? "neutral" : isValid ? "valid" : "invalid"

  const handleUsernameChange = (e) => {
    const newUsername = e.target.value
    setUsername(newUsername)
    onDataChange && onDataChange({ username: newUsername, url })
  }

  const handleUrlChange = (e) => {
    const newUrl = e.target.value
    setUrl(newUrl)
    onDataChange && onDataChange({ username, url: newUrl })
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl2 p-6 w-full max-w-sm
                     hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-shadow duration-300
                     flex flex-col gap-4">
      <h3 className="text-lg font-semibold">GitHub Profile</h3>

      <InputField
        label="Username"
        placeholder="simransajid"
        value={username}
        onChange={handleUsernameChange}
      />

      <InputField
        label="Profile URL"
        placeholder="https://github.com/simransajid"
        value={url}
        onChange={handleUrlChange}
        status={status}
      />
    </div>
  )
}

export default GitHubCard