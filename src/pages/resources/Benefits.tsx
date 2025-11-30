import { useState } from 'react';
import { FileText, Download, ExternalLink, Heart, Phone, Mail } from 'lucide-react';
import Footer from '../../components/Footer';

type ViewMode = 'main' | 'benefits-pdf';

export default function Benefits() {
  const [viewMode, setViewMode] = useState<ViewMode>('main');

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Benefits & Support Programs</h1>
        </div>
      </div>

      {viewMode === 'main' ? (
        <>
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Joint Community Benefits Trust</h2>
                <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                  CUPE 5536 members receive comprehensive health and welfare benefits through the Joint Community Benefits Trust (JCBT),
                  which administers benefits for employees covered by the Community Agreement.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-4xl mx-auto">
                <div className="bg-gradient-to-r from-[#8B1538] to-[#6B0F2B] p-8 text-center">
                  <img
                    src="/image copy copy.png"
                    alt="Joint Community Benefits Trust"
                    className="max-w-md w-full mx-auto"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Benefits Coverage</h3>
                  <p className="text-gray-700 mb-6">
                    The JCBT provides comprehensive benefits including extended health, dental, vision care,
                    life insurance, and long-term disability coverage. For complete details about your coverage,
                    eligibility, and how to make claims, visit the JCBT website.
                  </p>

                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <a
                      href="https://www.jcbt.ca/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-3 bg-[#8B1538] text-white rounded-lg font-semibold hover:bg-[#6B0F2B] transition-colors"
                    >
                      Visit JCBT Website
                      <ExternalLink className="ml-2 h-5 w-5" />
                    </a>
                    <button
                      onClick={() => setViewMode('benefits-pdf')}
                      className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#8B1538] text-[#8B1538] rounded-lg font-semibold hover:bg-[#fef5f7] transition-colors"
                    >
                      <FileText className="mr-2 h-5 w-5" />
                      View Benefits at a Glance
                    </button>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                    <div className="text-center">
                      <Heart className="h-8 w-8 text-[#8B1538] mx-auto mb-2" />
                      <h4 className="font-semibold text-gray-900 mb-1">Extended Health</h4>
                      <p className="text-sm text-gray-600">Prescription drugs, paramedical services, and more</p>
                    </div>
                    <div className="text-center">
                      <FileText className="h-8 w-8 text-[#8B1538] mx-auto mb-2" />
                      <h4 className="font-semibold text-gray-900 mb-1">Dental & Vision</h4>
                      <p className="text-sm text-gray-600">Comprehensive dental and vision care coverage</p>
                    </div>
                    <div className="text-center">
                      <Heart className="h-8 w-8 text-[#8B1538] mx-auto mb-2" />
                      <h4 className="font-semibold text-gray-900 mb-1">Life & Disability</h4>
                      <p className="text-sm text-gray-600">Group life insurance and long-term disability</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Enhanced Disability Management Program (EDMP)</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Your union and employer are committed to supporting your health and well-being. The Enhanced Disability
                    Management Program (EDMP) is designed to help you when you are absent from or struggling at work due to
                    an occupational or non-occupational illness or injury.
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">What is EDMP?</h3>
                  <p className="text-gray-700 mb-4">
                    The EDMP focuses on your quick and safe recovery with a proactive and customized disability management
                    program that helps you to either stay at work or successfully return to work. This may include medical,
                    personal, workplace and/or vocational issues.
                  </p>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-lg p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Participation Requirements</h3>
                  <p className="text-gray-700 mb-4">
                    Participation is required for all full-time and part-time employees covered by the CBA and HSPBA
                    collective agreements who have:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-[#564090] mr-3 font-bold">•</span>
                      <span>Missed one shift due to workplace illness or injury, or</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#564090] mr-3 font-bold">•</span>
                      <span>Missed five consecutive shifts due to a non work-related illness or injury</span>
                    </li>
                  </ul>
                  <p className="text-gray-700 mt-4 text-sm">
                    Regular employees who are otherwise struggling at work but do not meet the criteria, and casual employees
                    can refer themselves into the program, although services provided may vary.
                  </p>
                </div>

                <div className="bg-green-50 border-l-4 border-green-500 rounded p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Confidentiality Guaranteed</h3>
                  <p className="text-gray-700">
                    Your medical information is kept strictly confidential, and is only available to the disability management
                    team working directly on your file. Information is provided to managers and human resources only on a
                    need-to-know basis, limited to the nature of an absence and any functional information relating to a return to work.
                  </p>
                </div>

                <div className="bg-[#564090] text-white rounded-lg p-8 mb-8">
                  <h3 className="text-2xl font-bold mb-4">Contact CUPE's EDMP Advocate</h3>
                  <p className="text-white/90 mb-6">
                    CUPE's EDMP Advocate is <strong>Benita Spindel</strong>. Benita is available to assist you Monday-Friday
                    from 9 a.m. to 5 p.m.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 mr-3 flex-shrink-0" />
                      <a href="tel:250-508-0968" className="hover:underline">(250) 508-0968</a>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 mr-3 flex-shrink-0" />
                      <a href="mailto:admin@cupe.edmp.ca" className="hover:underline">admin@cupe.edmp.ca</a>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">EDMP Resources</h3>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">For HSPBA Members:</h4>
                    <ul className="space-y-2">
                      <li>
                        <a
                          href="https://www.heabc.bc.ca/Page4257.aspx"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#564090] hover:text-[#4a3577] flex items-center"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          HSPBA EDMP Overview
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://bcchs.cupe.ca/edmp/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#564090] hover:text-[#4a3577] flex items-center"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Learn How EDMP Applies to You
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">For CBA Members:</h4>
                    <ul className="space-y-2">
                      <li>
                        <a
                          href="https://www.heabc.bc.ca/Page4257.aspx"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#564090] hover:text-[#4a3577] flex items-center"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          CBA EDMP Overview
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://bcchs.cupe.ca/edmp/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#564090] hover:text-[#4a3577] flex items-center"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Learn How EDMP Applies to You
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded">
                  <p className="text-gray-700 text-sm">
                    <strong>Note:</strong> The EDMP was jointly negotiated and developed between each of the Community Bargaining
                    Association and Health Science Professionals' Bargaining Association, with the Health Employers Association of BC,
                    and is now part of those collective agreements.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <button
                onClick={() => setViewMode('main')}
                className="inline-flex items-center text-[#564090] hover:text-[#4a3577] mb-4"
              >
                ← Back to Benefits
              </button>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Benefits at a Glance</h2>
                <a
                  href="/JCBT_BaaG_Regular_2018-053.pdf"
                  download
                  className="inline-flex items-center px-4 py-2 bg-[#8B1538] text-white rounded-md hover:bg-[#6B0F2B] transition-colors"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </a>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg overflow-hidden" style={{ height: 'calc(100vh - 300px)', minHeight: '600px' }}>
              <iframe
                src="/JCBT_BaaG_Regular_2018-053.pdf"
                className="w-full h-full"
                title="Benefits at a Glance"
              />
            </div>

            <div className="text-center text-sm text-gray-600 mt-4">
              <p>Having trouble viewing the document? <a href="/JCBT_BaaG_Regular_2018-053.pdf" download className="text-[#8B1538] hover:text-[#6B0F2B] underline">Download it here</a></p>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
