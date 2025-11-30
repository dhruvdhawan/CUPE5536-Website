import Footer from '../../components/Footer';

export default function Equality() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Equality Statement</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.1s_forwards]">
              Union solidarity is based on the principle that union members are equal and deserve mutual respect at all levels. Any behaviour that creates conflict prevents us from working together to strengthen our union.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.2s_forwards]">
              As unionists, mutual respect, cooperation and understanding are our goals. We should neither condone nor tolerate behaviour that undermines the dignity or self-esteem of any individual or creates an intimidating, hostile or offensive environment.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.3s_forwards]">
              Discriminatory speech or conduct which is racist, sexist, transphobic or homophobic hurts and thereby divides us. So too, does discrimination on the basis of ability, age, class, religion, language and ethnic origin.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.4s_forwards]">
              Sometimes discrimination takes the form of harassment. Harassment means using real or perceived power to abuse, devalue or humiliate. Harassment should not be treated as a joke. The uneasiness and resentment that it creates are not feelings that help us grow as a union.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.5s_forwards]">
              Discrimination and harassment focus on characteristics that make us different; and they reduce our capacity to work together on shared concerns such as decent wages, safe working conditions, and justice in the workplace, society and in our union.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.6s_forwards]">
              CUPE's policies and practices must reflect our commitment to equality. Members, staff and elected officers must be mindful that all persons deserve dignity, equality and respect.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
