import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Check, Loader2 } from "lucide-react"

const steps = [
  "Uploading Resume",
  "Uploading Certificates",
  "Fetching GitHub",
  "Reading LinkedIn",
  "Building Career Memory",
  "Launching AI Mentor...",
]

function Processing() {
  const [completedSteps, setCompletedSteps] = useState(0)
  const navigate = useNavigate()
  const location = useLocation()
  const profileId = location.state?.profileId

  useEffect(() => {
    if (completedSteps < steps.length) {
      const timer = setTimeout(() => {
        setCompletedSteps((prev) => prev + 1)
      }, 900)

      return () => clearTimeout(timer)
    } else {
      const redirectTimer = setTimeout(() => {
        navigate("/chat", { state: { profileId } })
      }, 600)

      return () => clearTimeout(redirectTimer)
    }
  }, [completedSteps, navigate, profileId])

  const progressPercent = Math.round((completedSteps / steps.length) * 100)

  return (
    <div className="min-h-screen bg-base text-light flex flex-col items-center justify-center gap-8 px-4">
      <h1 className="text-2xl md:text-3xl font-bold text-center">
        Building Your Career Memory
      </h1>

      <div className="w-full max-w-md flex flex-col gap-4">
        {steps.map((step, index) => {
          const isDone = index < completedSteps
          const isActive = index === completedSteps

          return (
            <div
              key={step}
              className="flex items-center gap-3 text-sm md:text-base"
            >
              {isDone ? (
                <Check size={20} className="text-green-500 shrink-0" />
              ) : isActive ? (
                <Loader2 size={20} className="text-accent shrink-0 animate-spin" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-gray-700 shrink-0" />
              )}
              <span className={isDone ? "text-gray-300" : isActive ? "text-light" : "text-gray-600"}>
                {step}
              </span>
            </div>
          )
        })}
      </div>

      <div className="w-full max-w-md h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <p className="text-sm text-gray-500">{progressPercent}% complete</p>
    </div>
  )
}

export default Processing