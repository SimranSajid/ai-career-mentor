import { useState } from "react"
import { useNavigate } from "react-router-dom"
import UploadCard from "../components/dashboard/UploadCard"
import LinkedInCard from "../components/dashboard/LinkedInCard"
import GitHubCard from "../components/dashboard/GitHubCard"
import PrimaryButton from "../components/common/PrimaryButton"

function Dashboard() {
  const navigate = useNavigate()

  const handleSubmit = () => {
    navigate("/processing")
  }

  return (
    <div className="min-h-screen bg-base text-light py-12 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
        <h1 className="text-3xl md:text-4xl font-bold text-center">
          AI Career Mentor Dashboard
        </h1>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <UploadCard
            title="Resume"
            acceptedFormats=".pdf,.doc,.docx"
            multiple={false}
          />

          <UploadCard
            title="Certificates"
            acceptedFormats=".pdf,.png,.jpg,.jpeg"
            multiple={true}
          />

          <LinkedInCard />

          <GitHubCard />
        </div>

        <PrimaryButton onClick={handleSubmit}>
          SUBMIT
        </PrimaryButton>
      </div>
    </div>
  )
}

export default Dashboard