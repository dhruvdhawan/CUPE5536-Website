import Footer from '../../components/Footer';

export default function AfricanDescent() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">International Decade for People of African Descent</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.1s_forwards]">
              In 2013, the United Nations declared 2015 to 2024 the International Decade for People of African Descent with the theme: "People of African descent: recognition, justice and development." The Decade called on us to acknowledge, celebrate and emphasize the important contributions people of African descent make in our workplaces, union and society.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.2s_forwards]">
              It is also a call to the international community to promote sustainable and concrete ways to fight discrimination. This discrimination includes and is not limited to high rates of police violence, racial profiling, mass imprisonment, and structural racial discrimination in education, health, housing, and employment.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.3s_forwards]">
              The Decade acknowledged that people of African descent represent a distinct group whose human rights must be promoted and protected. This call for action is needed to ensure full inclusion in society.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.4s_forwards]">
              We are far from achieving this and a second Decade has been adopted by the UN from January 2025 to December 2034. This next Decade has a theme of consideration, justice and development. This is an opportunity for us as union and community members to continue supporting people of African descent in their struggles for recognition, justice and development. We can do this by reading the recommendations made by the UN, having conversations about how the goals of the Decade are reflected in the lives of our members and organizing spaces where we discuss ways to dismantle anti-Black racism in our union, workplaces and communities.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
