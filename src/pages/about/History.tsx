import Footer from '../../components/Footer';
import { Calendar, Users, Heart, Shield, Scale, HandHeart, Sparkles, ExternalLink } from 'lucide-react';

export default function History() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="relative overflow-hidden bg-gradient-to-r from-[#564090] via-[#6b50a0] to-[#564090] text-white py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEzIDAgNiAyLjY4NyA2IDZzLTIuNjg3IDYtNiA2LTYtMi42ODctNi02IDIuNjg3LTYgNi02ek0yNCAzOGMzLjMxMyAwIDYgMi42ODcgNiA2cy0yLjY4NyA2LTYgNi02LTIuNjg3LTYtNiAyLjY4Ny02IDYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-4 mb-4 animate-fade-in">
            <Calendar className="w-12 h-12" />
            <h1 className="text-5xl md:text-6xl font-black">Our History</h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl animate-fade-in-delay">
            A journey of solidarity, growth, and commitment to harm reduction workers
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="group relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 animate-slide-up">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-gradient-to-br from-[#564090] to-[#e74c3c] rounded-full flex items-center justify-center shadow-lg">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div className="ml-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-gradient-to-r from-[#564090] to-[#e74c3c] bg-clip-text text-transparent font-black text-2xl">1991</span>
                  <div className="h-1 flex-1 bg-gradient-to-r from-[#564090]/20 to-transparent rounded"></div>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Since the inception of the <a href="https://www.phs.ca/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#564090] hover:text-[#e74c3c] transition-colors inline-flex items-center gap-1">Portland Hotel Society (PHS)<ExternalLink className="w-4 h-4" /></a> in 1991, workers at PHS have been CUPE members. When PHS began and its workers left the Downtown Eastside Residents Association (DERA) to establish PHS, they did so under the umbrella of <a href="https://cupe1004.ca/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#564090] hover:text-[#e74c3c] transition-colors inline-flex items-center gap-1">CUPE 1004<ExternalLink className="w-4 h-4" /></a>, the Vancouver Civic Employees' Union.
                </p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 animate-slide-up-delay-1">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="ml-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-[#564090] bg-clip-text text-transparent font-black text-2xl">2023</span>
                  <div className="h-1 flex-1 bg-gradient-to-r from-blue-500/20 to-transparent rounded"></div>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  As PHS continued to expand and transform, it eventually rebranded as <span className="font-semibold text-blue-600">PHS Community Services Society</span>. Similarly, the members of PHS within CUPE 1004 made a significant decision in 2023 and voted to establish their own independent union, <span className="font-bold text-[#564090]">CUPE 5536</span>.
                </p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-white to-green-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-100 animate-slide-up-delay-2">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <div className="ml-6">
                <div className="flex items-center gap-3 mb-4">
                  <HandHeart className="w-6 h-6 text-green-600" />
                  <h3 className="text-2xl font-bold text-green-700">BC Harm Reduction Workers</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  With an eye on the future, they adopted the name <span className="font-bold text-green-700">BC Harm Reduction Workers</span> to underscore the foundational principle of harm reduction that underpins all their work, and to include their members in both the Lower Mainland and Vancouver Island.
                </p>
              </div>
            </div>

            <div className="relative mt-16 p-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-xl border-2 border-amber-200 animate-slide-up-delay-3">
              <div className="flex items-center gap-4 mb-6">
                <Scale className="w-10 h-10 text-amber-700" />
                <h2 className="text-3xl font-black text-gray-900">A Commitment to Justice and Solidarity</h2>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Within the broader labour movement, we advocate for the issues that matter to CUPE 5536 members and the communities they serve. We are committed to promoting economic and social justice for all workers everywhere.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                All that we do is based on <a href="https://cupe.ca/cupe-code-conduct" target="_blank" rel="noopener noreferrer" className="font-bold text-[#564090] hover:text-[#e74c3c] transition-colors inline-flex items-center gap-1">CUPE's fundamental values<ExternalLink className="w-4 h-4" /></a>:
              </p>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Users, text: 'Solidarity', color: 'from-blue-500 to-blue-600' },
                  { icon: Scale, text: 'Equality', color: 'from-green-500 to-green-600' },
                  { icon: Shield, text: 'Democracy', color: 'from-purple-500 to-purple-600' },
                  { icon: Heart, text: 'Integrity', color: 'from-red-500 to-red-600' },
                  { icon: HandHeart, text: 'Respect', color: 'from-pink-500 to-pink-600' }
                ].map((value, idx) => (
                  <div
                    key={value.text}
                    className="group relative bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-[#564090] animate-fade-in flex flex-col items-center text-center"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-bold text-gray-900 text-lg">{value.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-12 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-10 rounded-3xl shadow-2xl border-l-8 border-[#564090] animate-fade-in overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
              <blockquote className="relative text-white leading-relaxed italic">
                <div className="text-6xl text-[#564090] mb-4 opacity-50">"</div>
                <p className="text-xl mb-6 relative z-10">
                  These thousand crosses speak to us resoundingly, collectively, to warn us that to abandon the wretched, the miserable, the scorned, the scapegoated, makes a legitimate place for abandonment in our society, and this abandonment will go right up the social ladder but to truly care for lives at the bottom will make a place for care and this caring will ensure that no one be abandoned
                </p>
                <footer className="text-gray-300 not-italic font-semibold text-lg flex items-center gap-3 relative z-10">
                  <div className="w-1 h-12 bg-gradient-to-b from-[#564090] to-transparent rounded"></div>
                  <div>
                    <p className="text-[#564090] font-black">Bud Osborn</p>
                    <p className="text-sm text-gray-400">1998, "Oppenheimer Park"</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-slide-up-delay-1 {
          animation: slide-up 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-slide-up-delay-2 {
          animation: slide-up 0.8s ease-out 0.4s forwards;
          opacity: 0;
        }

        .animate-slide-up-delay-3 {
          animation: slide-up 0.8s ease-out 0.6s forwards;
          opacity: 0;
        }
      `}</style>

      <Footer />
    </div>
  );
}
