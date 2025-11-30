import { HelpCircle, Pizza } from 'lucide-react';
import Footer from '../../components/Footer';
import MeetingSchedule from '../../components/MeetingSchedule';
import LocationInfo from '../../components/LocationInfo';

export default function GMM() {
  const faqs = [
    {
      question: "What is the General Membership Meeting?",
      answer: "The General Membership Meeting (GMM) is the supreme governing body of CUPE 5536. It is not just a discussion group; it is where the official business of the union is conducted. It is the monthly venue where the Executive Board reports to the membership, and where members exercise their democratic power to direct the union's actions, expenditures, and policies."
    },
    {
      question: "What exactly happens during the meeting?",
      answer: "Our meetings follow a formal agenda to ensure all union business is covered efficiently. Standard items include: Adoption of the Agenda & Minutes; Executive Report from the President on the Local's activities, grievances, and strategic direction; Secretary-Treasurer's Report on finances (income and expenditures); Committee & Delegate Reports; Voting & Motions (the core of union democracy where members debate and vote on motions such as approving charitable donations, authorizing expenses, or adopting bylaws); New Business; and Good of the Union (announcements, solidarity shout-outs, and a moment of silence)."
    },
    {
      question: "Why is my attendance important?",
      answer: "The union is the membership. We require a quorum (a minimum number of members) to legally conduct business. Without you, we cannot pay bills, pass motions, or make critical decisions regarding bargaining and job action. Attending ensures you understand where your dues are going and gives you a direct say in your working conditions."
    },
    {
      question: "How do I join the meeting?",
      answer: "We operate on a hybrid model to ensure accessibility for all members. In-Person: We meet at 312 Main Street, Vancouver. We provide food (usually pizza, with vegan/veggie options) for those attending in person. It is a great way to build community with your coworkers. Via Zoom: Members can join remotely. We ask that you rename yourself clearly on Zoom so we can verify your membership for voting purposes."
    },
    {
      question: "Who can attend and vote?",
      answer: "GMMs are strictly for signed members of CUPE 5536. Initiation: If you are a new member attending your first meeting, we will conduct a 'Voting on New Members and Initiation' segment where you will collectively read the oath of obligation. Once sworn in, you have full voting rights. Observers: Non-members or guests (such as National Reps) may attend by invitation but cannot vote."
    },
    {
      question: "How do I get the Zoom link or agenda?",
      answer: "The agenda, previous minutes, and Zoom links are circulated via email prior to the meeting. If you are not receiving these emails, please contact info@cupe5536.ca immediately to update your contact information."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">General Membership Meetings</h1>
          <p className="text-xl text-white/90">
            The supreme governing body of CUPE 5536
          </p>
        </div>
      </div>

      <MeetingSchedule />

      <LocationInfo />

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <HelpCircle className="w-12 h-12 mx-auto mb-4 text-[#564090]" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-700">
              Everything You Need to Know About GMMs
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 border border-gray-200 rounded-lg hover:border-[#564090] transition-colors shadow-sm"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#564090] text-white p-8 rounded-lg text-center shadow-lg">
            <Pizza className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">
              Food at Every Meeting
            </h3>
            <p className="text-white/90 text-lg">
              Pizza (with vegan/veggie options) provided at in-person meetings!
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
