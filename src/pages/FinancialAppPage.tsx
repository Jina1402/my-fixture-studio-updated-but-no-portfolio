import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinancialAppPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-8 max-w-4xl mx-auto leading-tight">
          Manage your money like a real business. <br className="hidden md:block" /> Even if you're a team of one.
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Start your <strong className="text-gray-900 font-semibold">7-day free trial</strong> today. Track cash flow, separate personal pay from business funds, and monitor profit targets effortlessly.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 border-l border-t border-gray-200 mb-20 bg-gray-50/50">
          {[
            { num: '01', title: 'Income', desc: 'See every source in one monthly view.' },
            { num: '02', title: 'Expenses', desc: 'Capture spending before it disappears.' },
            { num: '03', title: 'Budgets', desc: 'Give each naira a clear job.' },
            { num: '04', title: 'Savings', desc: 'Turn goals into visible progress.' },
            { num: '05', title: 'Lists', desc: 'Plan shopping and market runs.' },
            { num: '06', title: 'Targets', desc: 'Set the income you are working toward.' },
            { num: '07', title: 'Bills', desc: 'Keep recurring commitments in view.' },
            { num: '08', title: 'Reports', desc: 'Read the month, not just the balance.' },
            { num: '09', title: 'Insights', desc: 'Notice patterns and build better habits.' },
          ].map((feature, idx) => (
            <div key={idx} className="p-8 md:p-10 border-r border-b border-gray-200 bg-white hover:bg-gray-50 transition-colors flex flex-col min-h-[220px] relative group">
              <span className="text-blue-600 font-bold text-sm mb-6 block">{feature.num}</span>
              <h3 className="text-2xl font-medium text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{feature.desc}</p>
              <div className="absolute bottom-4 right-4">
                <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-blue-600 group-hover:bg-blue-600 transition-colors"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-md mx-auto bg-gray-900 rounded-3xl p-8 text-white shadow-xl text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Full Financial Tool</h3>
            <div className="flex items-end justify-center gap-1 mb-2">
              <span className="text-5xl font-extrabold">₦5,000</span>
              <span className="text-gray-400 font-medium mb-1">/ month</span>
            </div>
            <p className="text-blue-400 text-sm font-medium">After 7-Day Free Trial</p>
          </div>
          
          <ul className="text-left space-y-4 mb-8">
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-blue-400 mr-3 shrink-0 mt-0.5" />
              <span className="text-gray-300">All Allocation Buckets</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-blue-400 mr-3 shrink-0 mt-0.5" />
              <span className="text-gray-300">Target Benchmarks</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-blue-400 mr-3 shrink-0 mt-0.5" />
              <span className="text-gray-300">Expense Logs & Shopping Lists</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-blue-400 mr-3 shrink-0 mt-0.5" />
              <span className="text-gray-300">Mobile & Desktop Access</span>
            </li>
          </ul>

          <a href="https://app.yourdomain.com/login" target="_blank" rel="noopener noreferrer" className="block w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-lg transition-colors flex items-center justify-center">
            Start My 7-Day Free Trial <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
