import { HelpCircle, Pizza } from 'lucide-react';

function FAQ() {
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
    <section className="py-12 sm:py-16 md:py-20 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <HelpCircle className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 text-gray-900 stroke-[3]" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase text-gray-900 mb-4 px-4">
            GMM FAQ
          </h2>
          <p className="text-base sm:text-lg md:text-xl font-bold text-gray-700 px-4">
            Everything You Need to Know
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white p-4 sm:p-6 border-3 border-gray-900 hover:border-black transition-colors"
            >
              <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-3 flex items-start gap-3">
                {faq.question.includes("food") && (
                  <Pizza className="w-6 h-6 flex-shrink-0 mt-1" />
                )}
                <span>{faq.question}</span>
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 bg-black text-white p-6 sm:p-8 text-center border-4 border-black transform -rotate-1 shadow-lg">
          <div className="transform rotate-1">
            <Pizza className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 stroke-[2.5]" />
            <h3 className="text-xl sm:text-2xl font-black uppercase mb-2 sm:mb-3">
              Food at Every Meeting
            </h3>
            <p className="text-gray-200 text-base sm:text-lg font-bold">
              Pizza (with vegan/veggie options) provided at in-person meetings!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
