import { useState } from 'react';
import { FileText, ChevronRight } from 'lucide-react';
import Footer from '../../components/Footer';

type Employer = 'phs' | 'hogans' | 'lrca' | null;
type JobType = 'mhw' | 'nurse' | 'social_worker' | null;

export default function CollectiveAgreements() {
  const [selectedEmployer, setSelectedEmployer] = useState<Employer>(null);
  const [selectedJobType, setSelectedJobType] = useState<JobType>(null);

  const resetSelections = () => {
    setSelectedEmployer(null);
    setSelectedJobType(null);
  };

  const selectEmployer = (employer: Employer) => {
    setSelectedEmployer(employer);
    setSelectedJobType(null);
  };

  const renderCSSEALinks = () => (
    <div className="space-y-3 mb-8">
      <h3 className="text-xl font-bold text-gray-900 mb-4">CSSEA Agreements</h3>
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> LRCA members are expected to transition to the Community Bargaining Agreement (CBA) by April 1, 2026.
        </p>
      </div>
      <ul className="space-y-3">
        <li>
          <a
            href="https://www.cssea.bc.ca/PDFs/Collective_Agreements/2022/2024JUNE/CommunityLivingServices_2022to2025_FINALSIGNED.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Community Living Services Collective Agreement (2022-2025)
          </a>
        </li>
        <li>
          <a
            href="https://www.cssea.bc.ca/PDFs/Collective_Agreements/2022/2024JUNE/GeneralServices_2022to2025_FINALSIGNED.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            General Services Collective Agreement (2022-2025)
          </a>
        </li>
        <li>
          <a
            href="https://www.cssea.bc.ca/PDFs/Collective_Agreements/2022/2024JUNE/IndigenousServices_2022to2025_FINALSIGNED.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Indigenous Services Collective Agreement (2022-2025)
          </a>
        </li>
        <li>
          <a
            href="/PDFs/Bargaining/2024/April12024WageGridsFINAL.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            April 1, 2023 and April 1, 2024 Wage Grids Agreement
          </a>
        </li>
        <li>
          <a
            href="/PDFs/Bargaining/2022/MOA_LWR_22_23.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            MOA April 1, 2022 Low Wage Redress Distribution and April 1, 2023 Preliminary Wage Grid - April 2023
          </a>
        </li>
      </ul>
    </div>
  );

  const renderCBALinks = () => (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Community Bargaining Agreement (CBA)</h3>
      <ul className="space-y-3">
        <li>
          <a
            href="/public/CAs/CBA/CBA_CA_2022-2025.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2022-2025 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/CBA/SummaryofChanges_2022-2025_NoInterps.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2022-2025 Summary of Changes
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/CBA/CBC_CA_2019-22.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2019-2022 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/CBA/SummaryofChanges_NoInterps.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2019-2022 Summary of Changes
          </a>
        </li>
        <li>
          <a
            href="http://members.heabc.bc.ca/public/CAs/CBA/2014-2019%20Community%20CA.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2014-2019 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/Page75.aspx"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Wage Schedules
          </a>
        </li>
        <li>
          <a
            href="/Page4855.aspx"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Community Benchmarks
          </a>
        </li>
        <li>
          <a
            href="https://chrf-bcgeu.nationbuilder.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Joint Community Health Retraining Fund
          </a>
        </li>
      </ul>
    </div>
  );

  const renderHSPLinks = () => (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Health Science Professionals (HSP)</h3>
      <ul className="space-y-3">
        <li>
          <a
            href="/public/CAs/HSP/HSP2022-2025.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2022-2025 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/HSP/SummaryofChanges_NoInterps2022.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2022-2025 Summary of Changes
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/HSP/HSP2019-2022.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2019-2022 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/HSP/SummaryofChanges_NoInterps.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2019-2022 Summary of Changes
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/HSP/HSP2012-2019_FINAL_3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2012-2019 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/Page22.aspx"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Wage Schedules
          </a>
        </li>
      </ul>

      <div className="mt-6 pl-4 border-l-4 border-[#564090] bg-gray-50 p-4 rounded-r">
        <p className="font-bold text-gray-900 mb-3">New Profile-Based Classification System</p>
        <p className="text-gray-700 text-sm mb-3">
          HEABC and HSPBA agreed to a new profile-based classification system which came into effect in 2024. The following documents relate to that new profile-based classification system.
        </p>
        <ul className="space-y-2">
          <li>
            <a
              href="/public/Classification%20Plans/HSP/Professional%20Groupings.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#564090] hover:text-[#4a3577] underline flex items-center text-sm"
            >
              <ChevronRight className="w-4 h-4 mr-1" />
              Professional Groupings
            </a>
          </li>
          <li>
            <a
              href="/public/Classification Plans/HSP/P1 Table of Contents.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#564090] hover:text-[#4a3577] underline flex items-center text-sm"
            >
              <ChevronRight className="w-4 h-4 mr-1" />
              Table of Contents: P1 Profiles
            </a>
          </li>
          <li>
            <a
              href="/public//Classification Plans/HSP/P1 Profiles.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#564090] hover:text-[#4a3577] underline flex items-center text-sm"
            >
              <ChevronRight className="w-4 h-4 mr-1" />
              P1 Profiles - Working Professional
            </a>
          </li>
          <li>
            <a
              href="/public//Classification Plans/HSP/P2A Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#564090] hover:text-[#4a3577] underline flex items-center text-sm"
            >
              <ChevronRight className="w-4 h-4 mr-1" />
              P2A Profile - Special Procedures/Techniques
            </a>
          </li>
          <li>
            <a
              href="/public//Classification Plans/HSP/P2B Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#564090] hover:text-[#4a3577] underline flex items-center text-sm"
            >
              <ChevronRight className="w-4 h-4 mr-1" />
              P2B Profile - Advanced Working Professional
            </a>
          </li>
          <li>
            <a
              href="/public//Classification Plans/HSP/S1-S4 Profiles.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#564090] hover:text-[#4a3577] underline flex items-center text-sm"
            >
              <ChevronRight className="w-4 h-4 mr-1" />
              S1-S4 Profiles – Supervisory/Leadership
            </a>
          </li>
          <li>
            <a
              href="/public//Classification Plans/HSP/Final Maintenance Agreement Classifcation Manual.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#564090] hover:text-[#4a3577] underline flex items-center text-sm"
            >
              <ChevronRight className="w-4 h-4 mr-1" />
              Maintenance Agreement & Classification Manual
            </a>
          </li>
        </ul>
      </div>
    </div>
  );

  const renderNBALinks = () => (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Nurses Bargaining Agreement (NBA)</h3>
      <ul className="space-y-3">
        <li>
          <a
            href="/public/CAs/NBA/NBA2022-2025CA.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2022-2025 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/NBA/2022-2025_SummaryofChanges_NoInterps.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2022-2025 Summary of Changes
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/NBA/NBA2019-2022CA.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2019-2022 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/NBA/SummaryofChanges_NoInterps.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2019-2022 Summary of Changes
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/NBA/NBA2014-2019CA.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2014-2019 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/NCA2012-2014.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            2012-2014 Collective Agreement
          </a>
        </li>
        <li>
          <a
            href="/public/CAs/Complete%20Tentative%20Agreement.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            March 10, 2009 Settlement Agreement - Extended collective agreement to 2012
          </a>
        </li>
        <li>
          <a
            href="/Page23.aspx"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Wage Schedules
          </a>
        </li>
        <li>
          <a
            href="/Page4081.aspx"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Joint NBA-HEABC Training/Education Partnership Fund
          </a>
        </li>
        <li>
          <a
            href="/Page4857.aspx"
            className="text-[#564090] hover:text-[#4a3577] underline flex items-center"
          >
            <ChevronRight className="w-4 h-4 mr-1" />
            Nursing Job Profiles
          </a>
        </li>
      </ul>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Collective Agreements</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-gray-700 leading-relaxed">
              Our collective agreements outline the terms and conditions of employment for CUPE 5536 members.
              These agreements are the result of collective bargaining and represent our commitment to fair wages,
              benefits, and working conditions.
            </p>
          </div>

          {!selectedEmployer && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FileText className="h-6 w-6 text-[#564090] mr-2" />
                Select Your Employer
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => selectEmployer('phs')}
                  className="p-6 border-2 border-gray-300 rounded-lg hover:border-[#564090] hover:bg-[#f5f3f9] transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-2">PHS Community Services Society</h3>
                  <p className="text-sm text-gray-600">Select this if you work for PHS</p>
                </button>
                <button
                  onClick={() => selectEmployer('lrca')}
                  className="p-6 border-2 border-gray-300 rounded-lg hover:border-[#564090] hover:bg-[#f5f3f9] transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-2">Ladysmith Resources Centre Association</h3>
                  <p className="text-sm text-gray-600">Select this if you work for LRCA</p>
                </button>
                <button
                  onClick={() => selectEmployer('hogans')}
                  className="p-6 border-2 border-gray-300 rounded-lg hover:border-[#564090] hover:bg-[#f5f3f9] transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-2">Hogan's Alley Society</h3>
                  <p className="text-sm text-gray-600">Select this if you work for Hogan's Alley</p>
                </button>
              </div>
            </div>
          )}

          {selectedEmployer === 'phs' && !selectedJobType && (
            <div>
              <button
                onClick={resetSelections}
                className="mb-6 text-[#564090] hover:text-[#4a3577] flex items-center"
              >
                ← Back to employer selection
              </button>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FileText className="h-6 w-6 text-[#564090] mr-2" />
                Select Your Job Type
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => setSelectedJobType('mhw')}
                  className="p-6 border-2 border-gray-300 rounded-lg hover:border-[#564090] hover:bg-[#f5f3f9] transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-2">Mental Health Worker / Community Support Worker</h3>
                </button>
                <button
                  onClick={() => setSelectedJobType('nurse')}
                  className="p-6 border-2 border-gray-300 rounded-lg hover:border-[#564090] hover:bg-[#f5f3f9] transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-2">Nurses</h3>
                </button>
                <button
                  onClick={() => setSelectedJobType('social_worker')}
                  className="p-6 border-2 border-gray-300 rounded-lg hover:border-[#564090] hover:bg-[#f5f3f9] transition-all text-left"
                >
                  <h3 className="font-bold text-gray-900 mb-2">Social Worker</h3>
                </button>
              </div>
            </div>
          )}

          {selectedEmployer === 'lrca' && (
            <div>
              <button
                onClick={resetSelections}
                className="mb-6 text-[#564090] hover:text-[#4a3577] flex items-center"
              >
                ← Back to employer selection
              </button>
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                {renderCSSEALinks()}
                {renderCBALinks()}
              </div>
            </div>
          )}

          {selectedEmployer === 'hogans' && (
            <div>
              <button
                onClick={resetSelections}
                className="mb-6 text-[#564090] hover:text-[#4a3577] flex items-center"
              >
                ← Back to employer selection
              </button>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Coming Soon</h3>
                <p className="text-gray-600">
                  Collective agreement information for Hogan's Alley Society will be available soon.
                </p>
              </div>
            </div>
          )}

          {selectedEmployer === 'phs' && selectedJobType === 'mhw' && (
            <div>
              <button
                onClick={() => setSelectedJobType(null)}
                className="mb-6 text-[#564090] hover:text-[#4a3577] flex items-center"
              >
                ← Back to job type selection
              </button>
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                {renderCBALinks()}
              </div>
            </div>
          )}

          {selectedEmployer === 'phs' && selectedJobType === 'social_worker' && (
            <div>
              <button
                onClick={() => setSelectedJobType(null)}
                className="mb-6 text-[#564090] hover:text-[#4a3577] flex items-center"
              >
                ← Back to job type selection
              </button>
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                {renderHSPLinks()}
              </div>
            </div>
          )}

          {selectedEmployer === 'phs' && selectedJobType === 'nurse' && (
            <div>
              <button
                onClick={() => setSelectedJobType(null)}
                className="mb-6 text-[#564090] hover:text-[#4a3577] flex items-center"
              >
                ← Back to job type selection
              </button>
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                {renderNBALinks()}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
