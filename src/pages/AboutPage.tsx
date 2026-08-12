import { X, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* SECTION 1: The Core Mission (Hero) */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full text-center">
        <div className="inline-flex items-center justify-center mb-8 px-5 py-2 bg-gray-50 rounded-full shadow-sm border border-gray-200">
          <span className="text-sm font-bold mr-2 tracking-wide uppercase">
            <span className="text-blue-600">Fix</span>
            <span className="text-purple-600">ture</span>
          </span>
          <span className="opacity-30 mx-1 text-gray-500">|</span>
          <span className="text-sm font-bold tracking-wide uppercase ml-2">
            <span className="text-blue-600">Fix</span>
            <span className="text-gray-500">ing your struc</span>
            <span className="text-purple-600">ture.</span>
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">
          Technology should make the work easier to see and easier to run.
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Fixture Studio helps individuals become more intentional with money and helps growing businesses replace operational clutter with clear, practical systems.
        </p>
      </section>

      {/* SECTION 2: The Problem ("Sound Familiar?") */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 border-b border-gray-800 pb-6">Sound Familiar?</h2>
            
            <ul className="space-y-6 mb-10">
              <li className="flex items-start">
                <X className="w-6 h-6 text-red-500 mr-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold text-lg block mb-1">Scattered Operations:</span>
                  <span className="text-gray-400">Your data lives across spreadsheets, different apps, and people's heads.</span>
                </div>
              </li>
              <li className="flex items-start">
                <X className="w-6 h-6 text-red-500 mr-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold text-lg block mb-1">Manual Gaps:</span>
                  <span className="text-gray-400">Your tools don't talk to each other — your team fills the gaps manually.</span>
                </div>
              </li>
              <li className="flex items-start">
                <X className="w-6 h-6 text-red-500 mr-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold text-lg block mb-1">Zero Visibility:</span>
                  <span className="text-gray-400">You have no real-time view of how your business is actually performing.</span>
                </div>
              </li>
              <li className="flex items-start">
                <X className="w-6 h-6 text-red-500 mr-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold text-lg block mb-1">Wasted Subscriptions:</span>
                  <span className="text-gray-400">You're paying for multiple tools, but none of them work together.</span>
                </div>
              </li>
              <li className="flex items-start">
                <X className="w-6 h-6 text-red-500 mr-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold text-lg block mb-1">Time Drain:</span>
                  <span className="text-gray-400">Hours are lost every week on tasks that should happen automatically.</span>
                </div>
              </li>
            </ul>

            <div className="bg-gray-800 rounded-2xl p-6 flex items-start border border-gray-700">
              <CheckCircle className="w-8 h-8 text-green-400 mr-4 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-bold text-xl block mb-2">The Fix:</span>
                <span className="text-gray-300 text-lg leading-relaxed">Fixture builds you one system that connects and automates everything — permanently.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Approach ("Show Us Where the Work Gets Stuck") */}
      <section className="py-24 bg-lime-300 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-gray-900 font-bold tracking-widest uppercase text-sm mb-6 border-b-2 border-gray-900 pb-1">
            Our Approach Begins With The Workflow
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            Show us where the work gets stuck.
          </h2>
          <div className="text-xl md:text-2xl text-gray-900 leading-relaxed font-medium">
            <p className="mb-6">
              Bring the forms, spreadsheets, approvals, stock records, or client handoffs your team uses today. We map what happens, identify the friction, and shape the right system before development begins.
            </p>
            <p className="font-bold border-t-2 border-gray-900/20 pt-8 mt-4">
              The result is a shared blueprint for what to simplify, automate, and build first.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: Why Fixture Studio? */}
      <section className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-200">
            <span className="inline-block text-blue-600 font-semibold tracking-wider uppercase text-sm mb-4">
              Why Fixture Studio
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
              Built for Practical Growth
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <span className="text-xl text-gray-700 font-medium leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Practical systems</strong>
                  shaped around real workflows.
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <span className="text-xl text-gray-700 font-medium leading-relaxed">
                  <strong className="text-gray-900 block mb-1">A finance product</strong>
                  that grows with your ambition.
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <span className="text-xl text-gray-700 font-medium leading-relaxed">
                  <strong className="text-gray-900 block mb-1">An accessible starting point</strong>
                  for individuals and small teams.
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <span className="text-xl text-gray-700 font-medium leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Tailored software</strong>
                  when spreadsheets stop scaling.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: How We Work With You (Step-by-Step Blueprint) */}
      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            How We Work With You
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gray-200 -z-10"></div>
            
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative text-center">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Audit & Mapping</h3>
              <p className="text-gray-600 leading-relaxed">
                We analyze your existing spreadsheets, tools, and handoffs to pinpoint exact friction points.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative text-center">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Architecture & Blueprint</h3>
              <p className="text-gray-600 leading-relaxed">
                We map out a unified relational database and automated workflow before writing code.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative text-center">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Implementation & Onboarding</h3>
              <p className="text-gray-600 leading-relaxed">
                We deploy your custom web app or database framework, integrate payments, and train your team.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
