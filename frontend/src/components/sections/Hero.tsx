export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-900 to-blue-700 text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-between px-6">

        {/* Left Side */}
        <div className="max-w-2xl">

          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
            🚀 India's AI Business Operating System
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl">
            Insurance.
            <br />
            Loans.
            <br />
            Real Estate.
            <br />
            <span className="text-yellow-400">
              Powered by AI.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-xl text-gray-300">
            One intelligent platform to manage Insurance, Loans,
            Real Estate, CRM, Automation and Business Growth.
          </p>

          <div className="mt-10 flex gap-5">

            <button className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black hover:bg-yellow-300">
              Get Started
            </button>

            <button className="rounded-xl border border-white/30 px-8 py-4 hover:bg-white/10">
              Learn More
            </button>

          </div>

        </div>

        {/* Right Side */}

        <div className="hidden lg:block">

          <div className="w-[420px] rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl shadow-2xl">

            <h2 className="text-3xl font-bold">
              Covixa AI
            </h2>

            <p className="mt-2 text-gray-300">
              Business Dashboard
            </p>

            <div className="mt-8 space-y-4">

              <div className="rounded-xl bg-blue-500/20 p-4">
                🛡 Insurance AI
              </div>

              <div className="rounded-xl bg-green-500/20 p-4">
                💰 Loan AI
              </div>

              <div className="rounded-xl bg-purple-500/20 p-4">
                🏠 Real Estate AI
              </div>

              <div className="rounded-xl bg-yellow-500/20 p-4">
                🤖 CRM Automation
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}