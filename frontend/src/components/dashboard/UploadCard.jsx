import { useState } from "react"
import { Check, X, UploadCloud } from "lucide-react"

function UploadCard({ title, acceptedFormats, multiple = false, onFilesChange }) {
  const [files, setFiles] = useState([])

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files)
    const updatedFiles = multiple ? [...files, ...selectedFiles] : selectedFiles

    setFiles(updatedFiles)
    onFilesChange && onFilesChange(updatedFiles)
  }

  const removeFile = (indexToRemove) => {
    const updatedFiles = files.filter((_, index) => index !== indexToRemove)
    setFiles(updatedFiles)
    onFilesChange && onFilesChange(updatedFiles)
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl2 p-6 w-full max-w-sm
                     hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-shadow duration-300">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>

      <label
        htmlFor={`file-${title}`}
        className="flex flex-col items-center justify-center gap-2
                   border-2 border-dashed border-gray-600 rounded-xl2
                   py-8 px-4 cursor-pointer
                   hover:border-accent transition-colors duration-300"
      >
        <UploadCloud size={28} className="text-accent" />
        <span className="text-sm text-gray-300">Choose File{multiple ? "s" : ""}</span>
        <span className="text-xs text-gray-500">{acceptedFormats.split(",").join("  ")}</span>
        <input
          id={`file-${title}`}
          type="file"
          multiple={multiple}
          accept={acceptedFormats}
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {files.map((file, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 text-sm"
            >
              <span className="flex items-center gap-2 truncate">
                <Check size={16} className="text-green-500 shrink-0" />
                <span className="truncate">{file.name}</span>
              </span>
              <button
                onClick={() => removeFile(index)}
                className="text-gray-400 hover:text-red-500 transition-colors duration-200 shrink-0 ml-2"
              >
                <X size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default UploadCard