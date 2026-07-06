function ProfileSummaryCard({ name, targetRole, topSkills, completeness }) {
  const circumference = 2 * Math.PI * 18
  const offset = circumference - (completeness / 100) * circumference

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl2 px-5 py-4
                     flex items-center justify-between gap-4 flex-wrap">
      <div>
        <h3 className="font-semibold text-light">{name}</h3>
        <p className="text-sm text-gray-400">{targetRole}</p>

        <div className="flex flex-wrap gap-2 mt-2">
          {topSkills.map((skill) => (
            <span
              key={skill}
              className="text-xs bg-accent/10 text-accent px-2.5 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <svg width="48" height="48" viewBox="0 0 48 48" className="-rotate-90">
          <circle
            cx="24" cy="24" r="18"
            fill="none" stroke="currentColor" strokeWidth="4"
            className="text-white/10"
          />
          <circle
            cx="24" cy="24" r="18"
            fill="none" stroke="currentColor" strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="text-accent transition-all duration-700 ease-out"
          />
        </svg>
        <span className="text-sm font-semibold text-light">{completeness}%</span>
      </div>
    </div>
  )
}

export default ProfileSummaryCard