import { ExternalLink, LayoutTemplate, Briefcase, BarChart } from 'lucide-react';

export default function DIYTemplatesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-8">
          <span>OPTION A</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-8 max-w-4xl mx-auto leading-tight">
          Ready-To-Use Notion Systems
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Plug-and-play Notion systems for business operations. Instantly download ready-made trackers, workflow templates, and operational dashboards.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Template 1 */}
          <div className="flex flex-col p-8 bg-white rounded-3xl border-2 border-gray-100 shadow-sm hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-gray-100 text-gray-700 rounded-xl flex items-center justify-center mb-6">
              <Briefcase className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Agencies Operations</h2>
            <p className="text-gray-600 mb-6 flex-grow">A complete workspace for small agencies to manage clients, projects, and daily tasks.</p>
            <div className="mb-6">
              <span className="text-lg font-bold text-gray-900">₦25,000</span>
            </div>
            <a href="#" className="w-full py-3 bg-white border-2 border-gray-200 hover:border-gray-900 text-gray-900 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Buy on Selar <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Template 2 */}
          <div className="flex flex-col p-8 bg-white rounded-3xl border-2 border-gray-100 shadow-sm hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-gray-100 text-gray-700 rounded-xl flex items-center justify-center mb-6">
              <BarChart className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Business Trackers</h2>
            <p className="text-gray-600 mb-6 flex-grow">Financial, inventory, and performance tracking templates to keep your metrics organized.</p>
            <div className="mb-6">
              <span className="text-lg font-bold text-gray-900">₦10,000</span>
            </div>
            <a href="#" className="w-full py-3 bg-white border-2 border-gray-200 hover:border-gray-900 text-gray-900 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Buy on Selar <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Template 3 */}
          <div className="flex flex-col p-8 bg-white rounded-3xl border-2 border-gray-100 shadow-sm hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-gray-100 text-gray-700 rounded-xl flex items-center justify-center mb-6">
              <LayoutTemplate className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Client Portals</h2>
            <p className="text-gray-600 mb-6 flex-grow">A shared space for you and your clients to collaborate, share files, and track project status.</p>
            <div className="mb-6">
              <span className="text-lg font-bold text-gray-900">₦15,000</span>
            </div>
            <a href="#" className="w-full py-3 bg-white border-2 border-gray-200 hover:border-gray-900 text-gray-900 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Buy on Selar <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
