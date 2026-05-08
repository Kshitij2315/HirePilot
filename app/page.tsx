export default function Dashboard() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-12">

        <div>
          <h1 className="text-5xl font-bold">
            Resume Analysis
          </h1>

          <p className="text-gray-400 mt-2">
            AI-powered career insights dashboard
          </p>
        </div>

        <button className="px-6 py-3 bg-blue-500 rounded-2xl hover:bg-blue-600 transition">
          Upload New Resume
        </button>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* ATS Score */}
        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">

          <h2 className="text-gray-400 mb-4">
            ATS Score
          </h2>

          <p className="text-7xl font-bold text-green-400">
            85%
          </p>

        </div>

        {/* Strengths */}
        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">

          <h2 className="text-gray-400 mb-4">
            Strengths
          </h2>

          <ul className="space-y-3 text-gray-300">
            <li>✔ Strong React Skills</li>
            <li>✔ AI/ML Experience</li>
            <li>✔ Good Resume Formatting</li>
            <li>✔ Project Portfolio</li>
          </ul>

        </div>

        {/* Improvements */}
        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">

          <h2 className="text-gray-400 mb-4">
            Improvements
          </h2>

          <ul className="space-y-3 text-gray-300">
            <li>• Add impact metrics</li>
            <li>• Improve ATS keywords</li>
            <li>• Add certifications</li>
            <li>• Add leadership experience</li>
          </ul>

        </div>

      </div>

      {/* Interview Questions */}
      <div className="mt-10 bg-zinc-900 p-8 rounded-3xl border border-zinc-800">

        <h2 className="text-3xl font-bold mb-6">
          Suggested Interview Questions
        </h2>

        <div className="space-y-4 text-gray-300">

          <p>
            1. Explain one AI/ML project you have worked on.
          </p>

          <p>
            2. How have you used React in your projects?
          </p>

          <p>
            3. What challenges did you face while building applications?
          </p>

          <p>
            4. Explain your strongest technical skill.
          </p>

        </div>

      </div>

    </main>
  );
}