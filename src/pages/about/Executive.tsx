import { Users } from 'lucide-react';
import Footer from '../../components/Footer';

export default function Executive() {
  const executiveMembers = [
    { name: 'Tara Hayes', position: 'President' },
    { name: 'Andy Healey', position: 'Vice President' },
    { name: 'Dhruv Dhawan', position: 'Secretary Treasurer' },
    { name: 'Carmel Edmonds', position: 'Communications Officer' },
    { name: 'Devin Lefebvre', position: 'CBA Unit Chair, Lower Mainland' },
    { name: 'Devin Bernard', position: 'CBA Unit Chair, Vancouver Island' },
    { name: 'Catherine Burton', position: 'Health and Safety Chair' },
    { name: 'Freddy Thomas', position: 'Indigenous Worker Representative' },
    { name: 'Doug Everitt', position: 'Peer Worker Representative' },
    { name: 'Nes Ozhusrev', position: 'Peer Worker Representative' },
    { name: 'Sam Thorpe', position: 'Young Worker Representative' },
  ];

  const stewards = {
    'PHS - Vancouver': [
      { name: 'Devin Lefebvre', position: 'Lead Steward' },
      { name: 'Lance Bogle', position: 'Steward' },
      { name: 'Tanisha Chandler', position: 'Steward' },
      { name: 'Sera Craigen', position: 'Steward' },
      { name: 'Dhruv Dhawan', position: 'Secretary-Treasurer' },
      { name: 'Doug Everitt', position: 'Peer Worker Representative' },
      { name: 'Tony Ferrari', position: 'Steward' },
      { name: 'Meris Goodman', position: 'Steward' },
      { name: 'Nes Ozhusrev', position: 'Steward' },
      { name: 'Sikander Sharma', position: 'Steward' },
      { name: 'Jonnie Sigurdson', position: 'Steward' },
      { name: 'Freddy Thomas', position: 'Indigenous Worker Representative' },
      { name: 'Ara Wilmot', position: 'Steward' },
      { name: 'Phil Wood', position: 'Steward' },
    ],
    'PHS - Victoria': [
      { name: 'Cameron Lindsay', position: 'Steward' },
      { name: 'Liz McIllwraith', position: 'Steward' },
    ],
    'Ladysmith Resources Centre Association': [
      { name: 'Tiffany De Ruyter De Wildt', position: 'Steward' },
      { name: 'Renee Hutchinson', position: 'Steward' },
      { name: 'Colton Lee-Snider', position: 'Steward' },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Executive and Stewards</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="flex items-center mb-8">
              <Users className="h-8 w-8 text-[#564090] mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">CUPE 5536 Executive Team</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {executiveMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-[#564090] font-medium">{member.position}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center mb-8">
              <Users className="h-8 w-8 text-[#564090] mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">CUPE 5536 Shop Stewards</h2>
            </div>
            <div className="space-y-12">
              {Object.entries(stewards).map(([location, members]) => (
                <div key={location}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-[#564090] pb-2">
                    {location}
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {members.map((member, index) => (
                      <div
                        key={index}
                        className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                      >
                        <h4 className="text-lg font-bold text-gray-900 mb-2">{member.name}</h4>
                        <p className="text-gray-600">{member.position}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
