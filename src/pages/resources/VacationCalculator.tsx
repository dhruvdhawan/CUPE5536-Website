import { useState } from 'react';
import { Calculator, Calendar, DollarSign, Clock, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import Footer from '../../components/Footer';

interface CalculationResult {
  hours: number;
  shifts: number;
}

interface FAQItem {
  question: string;
  answer: string;
}

export default function VacationCalculator() {
  const [rate, setRate] = useState('');
  const [hours, setHours] = useState('');
  const [shifts, setShifts] = useState('');
  const [worked, setWorked] = useState('');
  const [accrued, setAccrued] = useState('');
  const [banked, setBanked] = useState('');
  const [dateStringP, setDateStringP] = useState('');
  const [dateStringF, setDateStringF] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Does this give me the exact number of days I can take for my vacation?',
      answer: 'No. This is an estimate based on your regularly scheduled shifts and does not account for missed shifts (e.g., illness) or extra shifts picked up.'
    },
    {
      question: 'What if I am casual?',
      answer: 'Casual workers do not accrue vacation and are paid in lieu of benefits.'
    },
    {
      question: 'How close is the estimate?',
      answer: 'It depends. Factors like wage rate increases or carried-over vacation banks can affect accuracy. If the "Available Vacation Hours" matches exactly (e.g., 22 hours for 2 shifts), you might be slightly short.'
    },
    {
      question: 'I am going into my X year of continuous service. Doesn\'t that mean I accrue more vacation?',
      answer: 'The calculator uses your current vacation accrual percentage, which remains the same until July 1. If your vacation is scheduled after July 1, you may accrue at a higher rate after that date.'
    }
  ];

  const calculate = (
    rateVal: number,
    hoursVal: number,
    shiftsVal: number,
    workedVal: number,
    accruedVal: number,
    bankedVal: number,
    dateStringPVal: string,
    dateStringFVal: string
  ): CalculationResult => {
    const Percent = accruedVal / (rateVal * workedVal);
    const Weekly = hoursVal * shiftsVal;

    const payDate = new Date(
      parseInt(dateStringPVal.slice(4, 8)),
      parseInt(dateStringPVal.slice(2, 4)) - 1,
      parseInt(dateStringPVal.slice(0, 2))
    );
    const inputDate = new Date(
      parseInt(dateStringFVal.slice(4, 8)),
      parseInt(dateStringFVal.slice(2, 4)) - 1,
      parseInt(dateStringFVal.slice(0, 2))
    );

    const diffInMillis = inputDate.getTime() - payDate.getTime();
    const diffInDays = Math.floor(diffInMillis / (1000 * 3600 * 24));
    const Future = Math.floor(diffInDays / 7);

    const New = Future * Percent * Weekly;
    const Old = Math.floor((bankedVal + accruedVal) / rateVal);
    const Total = New + Old;

    return {
      hours: Math.floor(Total),
      shifts: Math.floor(Total / hoursVal)
    };
  };

  const handleCalculate = () => {
    setError('');

    const rateVal = parseFloat(rate);
    const hoursVal = parseFloat(hours);
    const shiftsVal = parseFloat(shifts);
    const workedVal = parseFloat(worked);
    const accruedVal = parseFloat(accrued);
    const bankedVal = parseFloat(banked);

    if ([rateVal, hoursVal, shiftsVal, workedVal, accruedVal, bankedVal].some(isNaN)) {
      setError('Please fill all fields with valid numbers');
      return;
    }

    if (dateStringP.length !== 8 || dateStringF.length !== 8) {
      setError('Please enter dates in DDMMYYYY format (e.g., 21022025)');
      return;
    }

    try {
      const calculationResult = calculate(
        rateVal,
        hoursVal,
        shiftsVal,
        workedVal,
        accruedVal,
        bankedVal,
        dateStringP,
        dateStringF
      );
      setResult(calculationResult);
    } catch (err) {
      setError('Error calculating. Please check your inputs.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-4">
            <Calculator className="h-12 w-12 mr-4" />
            <h1 className="text-4xl md:text-5xl font-bold">Vacation Calculator</h1>
          </div>
          <p className="text-center text-white/90 text-lg max-w-2xl mx-auto">
            Estimate your available vacation time based on your paystub information
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8 transform transition-all duration-300 hover:shadow-xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <DollarSign className="h-6 w-6 mr-2 text-[#564090]" />
                Enter Your Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Hourly Rate ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 25.50"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Hours per Shift
                  </label>
                  <input
                    type="number"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 8"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Shifts per Week
                  </label>
                  <input
                    type="number"
                    value={shifts}
                    onChange={(e) => setShifts(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 5"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Hours Worked on Paystub
                  </label>
                  <input
                    type="number"
                    value={worked}
                    onChange={(e) => setWorked(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 80"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Accrued Vacation ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={accrued}
                    onChange={(e) => setAccrued(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 320.00"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Vacation Balance ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={banked}
                    onChange={(e) => setBanked(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 1200.00"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Paystub End Date (DDMMYYYY)
                  </label>
                  <input
                    type="text"
                    value={dateStringP}
                    onChange={(e) => setDateStringP(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 21022025"
                    maxLength={8}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Target Date (DDMMYYYY)
                  </label>
                  <input
                    type="text"
                    value={dateStringF}
                    onChange={(e) => setDateStringF(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#564090] focus:ring-2 focus:ring-[#564090]/20 transition-all outline-none"
                    placeholder="e.g., 01062025"
                    maxLength={8}
                  />
                </div>
              </div>

              {error && (
                <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded animate-shake">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <button
                onClick={handleCalculate}
                className="mt-8 w-full bg-gradient-to-r from-[#564090] to-[#4a3577] text-white py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
              >
                <Calculator className="h-5 w-5 mr-2" />
                Calculate Vacation Time
              </button>
            </div>

            {result && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-8 border-2 border-green-200 animate-fadeIn">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Clock className="h-6 w-6 mr-2 text-green-600" />
                  Your Results
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-6 shadow-md transform transition-all hover:scale-105">
                    <p className="text-sm text-gray-600 mb-2">Available Vacation Hours</p>
                    <p className="text-4xl font-bold text-[#564090]">{result.hours}</p>
                    <p className="text-xs text-gray-500 mt-2">hours of vacation time</p>
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-md transform transition-all hover:scale-105">
                    <p className="text-sm text-gray-600 mb-2">Available Shifts</p>
                    <p className="text-4xl font-bold text-[#564090]">{result.shifts}</p>
                    <p className="text-xs text-gray-500 mt-2">shifts you can take off</p>
                  </div>
                </div>
                <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> This is an estimate based on your regularly scheduled shifts and does not account for missed shifts or extra shifts picked up.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-8 sticky top-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <HelpCircle className="h-6 w-6 mr-2 text-[#564090]" />
                How to Use
              </h2>
              <div className="space-y-4 text-sm text-gray-700">
                <p className="font-semibold text-gray-900">Using information from your last paystub:</p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Hourly Rate:</strong> Enter your "Rate"</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Hours worked:</strong> Enter regular "Hours/Units"</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Accrued Vacation:</strong> "Vacation - Dollars Accrued"</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Vacation Balance:</strong> "Vacation - Dollars Balance"</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Paystub End Date:</strong> END of pay period (e.g., 2/21/2025 → 21022025)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Hours per Shift:</strong> Your regularly scheduled hours</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Shifts per Week:</strong> Number of shifts scheduled weekly</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#564090] mr-2 font-bold">•</span>
                    <span><strong>Target Date:</strong> Date you plan to begin vacation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <HelpCircle className="h-6 w-6 mr-2 text-[#564090]" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 last:border-0">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full py-4 flex items-center justify-between text-left hover:text-[#564090] transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  {expandedFAQ === index ? (
                    <ChevronUp className="h-5 w-5 text-[#564090] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFAQ === index && (
                  <div className="pb-4 text-gray-700 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded">
            <p className="text-sm text-gray-700">
              <strong>Important:</strong> This calculator only provides an estimate and should not be considered exact.
              It is only for members under the HEABC Agreement.
            </p>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }

        .animate-shake {
          animation: shake 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
