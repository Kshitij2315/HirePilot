export default function Dashboard() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Resume Analysis
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-zinc-900 p-6 rounded-3xl">
          <h2 className="text-xl mb-4 text-gray-400">
            ATS Score
          </h2>

          <p className="text-6xl font-bold text-green-400">
            85%
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl">
          <h2 className="text-xl mb-4 text-gray-400">
            Strengths
          </h2>

          <ul className="space-y-2 text-gray-300">
            <li>✔ Strong React Skills</li>
            <li>✔ AI/ML Experience</li>
            <li>✔ Clean Resume Structure</li>
          </ul>
        </div>

        <div className="bg-zinc-900 p-6 rounded-3xl">
          <h2 className="text-xl mb-4 text-gray-400">
            Improvements
          </h2>

          <ul className="space-y-2 text-gray-300">
            <li>• Add measurable impact</li>
            <li>• Improve ATS keywords</li>
            <li>• Add certifications</li>
          </ul>
        </div>

      </div>

    </main>
  );
}