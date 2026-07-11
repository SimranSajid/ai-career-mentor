import { useNavigate } from "react-router-dom"
import { Sparkles, FileText, Award, Code2, User, Upload, Cpu, Brain, MessageCircle, ArrowRight } from "lucide-react"
import PrimaryButton from "../components/common/PrimaryButton"

const features = [
  {
    icon: FileText,
    title: "Resume Analysis",
    description: "Get deep insights into your resume's strengths and gaps.",
  },
  {
    icon: Award,
    title: "Certificate Analysis",
    description: "Your certifications are read and factored into every recommendation.",
  },
  {
    icon: Code2,
    title: "GitHub Analysis",
    description: "Your repos and contributions shape your personalized roadmap.",
  },
  {
    icon: User,
    title: "LinkedIn Analysis",
    description: "Your professional profile adds context no resume alone can give.",
  },
]

const howItWorks = [
  { icon: Upload, label: "Upload Files" },
  { icon: Cpu, label: "Data Processing" },
  { icon: Brain, label: "Cognee Memory" },
  { icon: Sparkles, label: "AI Career Mentor" },
  { icon: MessageCircle, label: "Chat" },
]

function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-night text-light">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles size={22} className="text-accent" />
          <span className="font-bold text-lg">AI Career Mentor</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#features" className="hover:text-light transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-light transition-colors">How it Works</a>
          <button onClick={() => navigate("/dashboard")} className="hover:text-light transition-colors">
            Dashboard
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 py-24 md:py-32 gap-6">
        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
          AI Career Mentor
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-xl">
          Your AI mentor that remembers everything about your career. Upload your
          resume, certificates, GitHub and LinkedIn profile once — then chat
          naturally for personalized career guidance.
        </p>
        <PrimaryButton onClick={() => navigate("/dashboard")}>
          Start Analysis →
        </PrimaryButton>
      </section>

      {/* Feature Cards */}
      <section id="features" className="px-6 md:px-12 py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          What We Analyze
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white/5 border border-white/10 rounded-xl2 p-6
                         hover:border-accent hover:-translate-y-1
                         transition-all duration-300"
            >
              <Icon size={28} className="text-accent mb-4" />
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-sm text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="px-6 md:px-12 py-16 md:py-24 border-t border-white/10">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-16">
          How it Works
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 max-w-5xl mx-auto">
          {howItWorks.map(({ icon: Icon, label }, index) => (
              <div key={label} className="flex flex-col md:flex-row items-center gap-4 md:gap-4">
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30
                                 flex items-center justify-center">
                  <Icon size={24} className="text-accent" />
                </div>
                <span className="text-sm text-gray-300 text-center whitespace-nowrap">
                  {label}
                </span>
              </div>

              {index < howItWorks.length - 1 && (
                <ArrowRight size={20} className="text-gray-600 rotate-90 md:rotate-0 shrink-0" />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Landing