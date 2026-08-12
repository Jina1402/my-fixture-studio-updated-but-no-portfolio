import { ExternalLink, LayoutTemplate, Code } from 'lucide-react';

export default function WorkPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-8">
          <span>OUR PORTFOLIO</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-8 max-w-4xl mx-auto leading-tight">
          Explore our templates and custom web apps.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Take a look at some of the customized systems and fully bespoke web applications we've built for growing businesses.
        </p>
      </section>

      {/* Templates Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3 mb-10 border-b border-gray-200 pb-4">
          <LayoutTemplate className="w-8 h-8 text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-900">Customized Templates</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Template 1 */}
          <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="aspect-[16/10] bg-gray-50 flex items-center justify-center border-b border-gray-100 group-hover:bg-blue-50 transition-colors">
              <span className="text-gray-400 font-medium text-sm uppercase tracking-wider group-hover:text-blue-400 transition-colors">HR Tracker Preview</span>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Staff & HR Management</h3>
              <p className="text-gray-600 mb-8 flex-grow leading-relaxed">A complete framework for tracking employee performance, onboarding, and recruitment pipelines.</p>
              <a href="#" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                View Template <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
          {/* Template 2 */}
          <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="aspect-[16/10] bg-gray-50 flex items-center justify-center border-b border-gray-100 group-hover:bg-blue-50 transition-colors">
              <span className="text-gray-400 font-medium text-sm uppercase tracking-wider group-hover:text-blue-400 transition-colors">Inventory System Preview</span>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Inventory & Restock Engine</h3>
              <p className="text-gray-600 mb-8 flex-grow leading-relaxed">Real-time stock tracking across multiple locations with automated reorder alerts.</p>
              <a href="#" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                View Template <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
          {/* Template 3 */}
          <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="aspect-[16/10] bg-gray-50 flex items-center justify-center border-b border-gray-100 group-hover:bg-blue-50 transition-colors">
              <span className="text-gray-400 font-medium text-sm uppercase tracking-wider group-hover:text-blue-400 transition-colors">Client Portal Preview</span>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Client Portal</h3>
              <p className="text-gray-600 mb-8 flex-grow leading-relaxed">Give your clients a branded space to monitor project status and share secure documents.</p>
              <a href="#" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                View Template <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Web Apps Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mt-8">
        <div className="flex items-center gap-3 mb-12 border-b border-gray-200 pb-4">
          <Code className="w-8 h-8 text-gray-900" />
          <h2 className="text-3xl font-bold text-gray-900">Custom Web Apps & ERPs</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Web App 1 */}
          <div className="flex flex-col xl:flex-row gap-8 items-center bg-gray-50 p-6 rounded-3xl border border-gray-100">
            <div className="w-full xl:w-1/2 aspect-video bg-gray-900 rounded-2xl flex items-center justify-center overflow-hidden shadow-inner relative">
              <span className="text-gray-600 font-medium text-sm uppercase tracking-wider">Enterprise ERP Preview</span>
              <div className="absolute top-0 inset-x-0 h-1 bg-blue-500"></div>
            </div>
            <div className="w-full xl:w-1/2 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Logistics Operations Hub</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                A fully custom web application built from the ground up for a mid-sized logistics company, combining fleet tracking, driver payouts, and client invoicing into one dashboard.
              </p>
              <a href="#" className="inline-flex items-center w-fit px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-colors">
                View Live App <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
          {/* Web App 2 */}
          <div className="flex flex-col xl:flex-row gap-8 items-center bg-gray-50 p-6 rounded-3xl border border-gray-100">
            <div className="w-full xl:w-1/2 aspect-video bg-gray-900 rounded-2xl flex items-center justify-center overflow-hidden shadow-inner relative">
              <span className="text-gray-600 font-medium text-sm uppercase tracking-wider">EdTech Platform Preview</span>
              <div className="absolute top-0 inset-x-0 h-1 bg-blue-500"></div>
            </div>
            <div className="w-full xl:w-1/2 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Student Learning Platform</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                A bespoke student portal managing course delivery, interactive assignments, and automated grading with seamless payment integrations.
              </p>
              <a href="#" className="inline-flex items-center w-fit px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-colors">
                View Live App <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
