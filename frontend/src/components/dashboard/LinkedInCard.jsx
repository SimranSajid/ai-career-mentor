import { useState } from "react"
import InputField from "../common/InputField"
import TextArea from "../common/TextArea"

function LinkedInCard({ onDataChange }) {
  const [url, setUrl] = useState("")
  const [about, setAbout] = useState("")

  const isValid = url.startsWith("https://linkedin.com/in/")
  const status = url === "" ? "neutral" : isValid ? "valid" : "invalid"

  const handleUrlChange = (e) => {
    const newUrl = e.target.value
    setUrl(newUrl)
    onDataChange && onDataChange({ url: newUrl, about })
  }

  const handleAboutChange = (e) => {
    const newAbout = e.target.value
    setAbout(newAbout)
    onDataChange && onDataChange({ url, about: newAbout })
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl2 p-6 w-full max-w-sm
                     hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-shadow duration-300
                     flex flex-col gap-4">
      <h3 className="text-lg font-semibold">LinkedIn Profile</h3>

      <InputField
        label="Profile URL"
        placeholder="https://linkedin.com/in/username"
        value={url}
        onChange={handleUrlChange}
        status={status}
      />

      <TextArea
        label="About Section"
        placeholder="Paste your LinkedIn About section here..."
        value={about}
        onChange={handleAboutChange}
      />
    </div>
  )
}

export default LinkedInCard