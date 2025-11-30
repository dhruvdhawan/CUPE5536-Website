import { ExternalLink } from 'lucide-react';
import Footer from '../../components/Footer';

export default function Pensions() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Pensions</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              CUPE 5536 members are part of the <strong>Municipal Pension Plan (MPP)</strong>, one of
              the largest pension plans in British Columbia. The MPP provides secure retirement income
              for municipal workers across the province.
            </p>
            <p className="text-gray-700 leading-relaxed">
              For detailed information about your pension, including contribution rates, retirement options,
              benefit calculations, and planning tools, please visit the Municipal Pension Plan website.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#2d8a6e] to-[#247d61] rounded-xl shadow-xl p-8 md:p-12 text-center">
            <div className="mb-8">
              <img
                src="/image copy.png"
                alt="Municipal Pension Plan"
                className="max-w-md w-full mx-auto"
              />
            </div>

            <h2 className="text-2xl font-bold text-white mb-4">
              Visit the Municipal Pension Plan Website
            </h2>

            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Access your pension account, use retirement planning calculators, download forms,
              and find answers to all your pension-related questions.
            </p>

            <a
              href="https://mpp.pensionsbc.ca/welcome-to-the-plan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-[#2d8a6e] rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Go to MPP Website
              <ExternalLink className="ml-3 h-5 w-5" />
            </a>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Member Resources</h3>
              <p className="text-gray-600 text-sm">
                Access your pension statement, update beneficiaries, and manage your account online.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Planning Tools</h3>
              <p className="text-gray-600 text-sm">
                Use retirement calculators and tools to plan your financial future.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Contact MPP</h3>
              <p className="text-gray-600 text-sm">
                Get help from pension specialists via phone, email, or in-person appointments.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 border-l-4 border-blue-400 p-6 rounded">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
              <span className="text-blue-400 mr-2">ℹ</span>
              Need Help?
            </h3>
            <p className="text-gray-700 text-sm">
              If you have questions about how your pension relates to your collective agreement or need
              assistance navigating pension issues, please contact your union representative.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
