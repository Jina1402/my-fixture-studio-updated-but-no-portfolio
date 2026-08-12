import { ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const scrollToForm = () => {
    const form = document.getElementById('inquiry-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPathways = () => {
    const pathways = document.getElementById('pathways');
    if (pathways) {
      pathways.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION 1: THE HERO */}
      <section className="pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gray-50 border border-gray-200 font-medium text-sm mb-8 shadow-sm">
          <Zap className="w-4 h-4 text-blue-500 fill-current" />
          <span className="font-bold tracking-wide uppercase">
            <span className="text-blue-600">Fix</span>
            <span className="text-purple-600">ture</span>
            <span className="opacity-30 mx-3 text-gray-500">|</span> 
            <span className="text-blue-600">Fix</span>
            <span className="text-gray-500">ing your struc</span>
            <span className="text-purple-600">ture</span>
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-8 max-w-4xl mx-auto leading-tight">
          Build better money habits. <br className="hidden md:block" /> Build better business systems.
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          No more messy spreadsheets, missing records, or duct-taped tools. Whether you need a simple app to master your cash flow, a budget-friendly custom system, or full custom software, Fixture Studio builds digital engines that help your business run smoothly.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={scrollToPathways} className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium text-lg transition-colors flex items-center justify-center">
            Explore The 3 Pathways <ArrowRight className="ml-2 w-5 h-5" />
          </button>
          <button onClick={scrollToForm} className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-200 hover:border-gray-900 hover:bg-gray-50 text-gray-900 rounded-full font-medium text-lg transition-all">
            Book a System Inquiry
          </button>
        </div>
      </section>

      {/* SECTION 2: THE FIXTURE STUDIO VISION */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">💡 Start Small. Scale Smart.</h2>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            You shouldn't have to spend millions on custom software when you're just getting organized. We designed Fixture Studio as an ecosystem that grows alongside your business:
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl mb-6">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Master Your Money</h3>
              <p className="text-gray-600 leading-relaxed">Start with our ₦5,000/mo Financial App (with a 7-day free trial) to manage cash flow and profit targets.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl mb-6">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Organize Operations</h3>
              <p className="text-gray-600 leading-relaxed">Upgrade to a customized system built around your exact workflow without paying web app prices.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl mb-6">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Scale Your Enterprise</h3>
              <p className="text-gray-600 leading-relaxed">Build custom web applications, client portals, and ERPs as your team and operations grow.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE THREE PATHWAYS */}
      <section id="pathways" className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">The Three Pathways</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose the stage that fits your business right now.</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Pathway 1 */}
          <div className="flex flex-col border border-gray-200 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow bg-white">
            <div className="p-8 bg-gray-50 border-b border-gray-100">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Pathway 1</span>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">The Finance App</h3>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">For Individuals, Freelancers & Solos</p>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Ready-to-Use Financial Tool</h4>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Stop guessing where your money went. A structured tool to track income, allocate revenue into buckets, set targets, and build better financial habits.
              </p>
              <div className="mt-auto">
                <div className="mb-6">
                  <p className="text-2xl font-bold text-gray-900">₦5,000<span className="text-lg text-gray-500 font-normal"> / mo</span></p>
                  <p className="text-sm text-green-600 font-medium">7-Day Free Trial</p>
                </div>
                <Link to="/financial-app" className="block w-full text-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors">
                  Start 7-Day Free Trial
                </Link>
              </div>
            </div>
          </div>

          {/* Pathway 2 */}
          <div className="flex flex-col border-2 border-gray-900 rounded-3xl overflow-hidden shadow-lg bg-white relative transform md:-translate-y-4">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-blue-600"></div>
            <div className="p-8 bg-gray-50 border-b border-gray-200">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Pathway 2</span>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Pre-Built & Customized</h3>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">For Businesses on a Budget</p>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Operations Frameworks</h4>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Get an organized business operating system. Choose an instant DIY template or have us build a tailored setup specifically for your team's workflow.
              </p>
              <div className="mt-auto">
                <div className="flex flex-col gap-3">
                  <Link to="/templates" className="flex items-center justify-center text-center px-4 py-4 border-2 border-gray-200 hover:border-gray-900 text-gray-900 rounded-xl font-semibold transition-colors text-base lg:text-lg">
                    DIY Templates ↗
                  </Link>
                  <Link to="/services#airtable-inquiry-form" className="flex items-center justify-center text-center px-4 py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-semibold transition-colors text-base lg:text-lg">
                    Tailored Setup ↓
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Pathway 3 */}
          <div className="flex flex-col border border-gray-200 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow bg-white">
            <div className="p-8 bg-gray-50 border-b border-gray-100">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Pathway 3</span>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Custom Web Apps & ERPs</h3>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">For Growing & Established Enterprises</p>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Custom Operations Architecture</h4>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Complete, custom-coded web software, client portals, multi-department tools, and ERPs built ground-up around your complex company setup.
              </p>
              <div className="mt-auto">
                <div className="mb-6">
                  <p className="text-xl font-bold text-gray-900">Custom Enterprise Proposal</p>
                </div>
                <button onClick={scrollToForm} className="block w-full text-center px-6 py-3 border-2 border-gray-200 hover:border-gray-900 text-gray-900 rounded-xl font-medium transition-colors mb-3">
                  Book Custom Setup Call
                </button>
                <Link to="/work" className="block w-full text-center text-gray-600 hover:text-blue-600 font-medium transition-colors text-sm">
                  Explore Web Apps &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY FIXTURE STUDIO? */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Built for real clarity, speed, and operations that work.</h2>
            </div>
            <div className="space-y-12">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">Built for Real Work, Not Tech Stress</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">You started a business to build something great and make money—not to spend hours fixing spreadsheets, chasing lost records, or copy-pasting data.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">Customized to Your Exact Flow</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">We don't force rigid software on you. We build systems around how <em>you</em> and your team already work so adoption is seamless.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">Zero Technical Jargon</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">No complicated tech talk. We deliver clean, intuitive digital tools that save you hours from day one.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FAQ */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">How does the 7-day free trial for the Financial App work?</h3>
            <p className="text-gray-600 leading-relaxed">You get full, unrestricted access to the Finance App for 7 days—track your income, organize budget buckets, and set targets. You won't be charged until your trial ends, and you can cancel anytime.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">What is the main difference between Pathway 2 and Pathway 3?</h3>
            <p className="text-gray-600 leading-relaxed mb-4">Both pathways give you a system <strong>custom-built around your specific business workflow</strong>.</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li><strong>Pathway 2</strong> uses powerful database frameworks (like Airtable or Notion) to build your customized system quickly and affordably—ideal for businesses that want their own system without paying web app pricing.</li>
              <li><strong>Pathway 3</strong> is for businesses that need dedicated web application software, custom client portals, or multi-department ERPs built ground-up.</li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Can I start with Pathway 1 or 2 and move to Pathway 3 later?</h3>
            <p className="text-gray-600 leading-relaxed">Yes! That is the core vision of Fixture Studio. As your operations expand and your budget grows, we can seamlessly migrate your data and expand your tools into custom software.</p>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTEGRATED INQUIRY FORM */}
      <section id="inquiry-form" className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Tell Us About Your Business Headache</h3>
              <p className="text-lg text-gray-600">Which area of your business or money management feels chaotic right now?</p>
            </div>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="e.g., Jane Doe" />
                </div>
                <div>
                  <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-2">Work Email / WhatsApp Number</label>
                  <input type="text" id="contact" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="e.g., jane@company.com" />
                </div>
              </div>

              <div>
                <label htmlFor="pathway" className="block text-sm font-medium text-gray-700 mb-2">Which pathway fits your needs best?</label>
                <select id="pathway" defaultValue="" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white">
                  <option value="" disabled>Select a pathway...</option>
                  <option value="pathway1">I want to start the 7-Day Free Trial (₦5,000/mo Finance App)</option>
                  <option value="pathway2">I need a Budget-Friendly Customized System (Pathway 2)</option>
                  <option value="pathway3">I need a Full Custom Web App / ERP Setup (Pathway 3)</option>
                </select>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Briefly describe what process or issue is slowing you down:</label>
                <textarea id="description" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none" placeholder="We are losing track of stock and client orders, Excel is getting messy..."></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium text-lg transition-colors mt-4">
                Submit Inquiry to Fixture Studio
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
