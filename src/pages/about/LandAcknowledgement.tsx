import { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import Footer from '../../components/Footer';
import TerritoryMap, { territories } from '../../components/TerritoryMap';

interface TooltipProps {
  term: string;
  definition: string;
  children: React.ReactNode;
}

interface PronunciationProps {
  name: string;
  pronunciation: string;
  children: React.ReactNode;
}

function Tooltip({ term, definition, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        className="border-b-2 border-dotted border-[#564090] cursor-help text-gray-700 hover:text-gray-900 transition-colors duration-200"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </span>
      {isVisible && (
        <span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 bg-gray-900 text-white text-sm rounded-lg p-4 shadow-xl z-10 pointer-events-none">
          <span className="font-bold block mb-2">{term}</span>
          <span className="block leading-relaxed">{definition}</span>
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></span>
        </span>
      )}
    </span>
  );
}

function Pronunciation({ name, pronunciation, children }: PronunciationProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        className="border-b-2 border-dotted border-emerald-600 cursor-help text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </span>
      {isVisible && (
        <span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 bg-emerald-700 text-white text-sm rounded-lg p-3 shadow-xl z-10 pointer-events-none">
          <span className="font-bold block mb-1">{name}</span>
          <span className="block text-emerald-50 italic">Pronunciation: {pronunciation}</span>
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-emerald-700"></span>
        </span>
      )}
    </span>
  );
}

export default function LandAcknowledgement() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedTerritories, setSelectedTerritories] = useState<string[]>(
    territories.map(t => t.id)
  );

  const toggleTerritory = (territoryId: string) => {
    setSelectedTerritories(prev =>
      prev.includes(territoryId)
        ? prev.filter(id => id !== territoryId)
        : [...prev, territoryId]
    );
  };

  const selectRegion = (region: string) => {
    const regionTerritories = territories
      .filter(t => t.region === region)
      .map(t => t.id);
    setSelectedTerritories(regionTerritories);
  };

  const selectAll = () => {
    setSelectedTerritories(territories.map(t => t.id));
  };

  const clearAll = () => {
    setSelectedTerritories([]);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#564090] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Land Acknowledgement</h1>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.1s_forwards]">
              CUPE 5536 wishes to acknowledge that we live and work on the{' '}
              <Tooltip
                term="Unceded"
                definition="Unceded means that the land was never legally ceded, or given up to the Crown, through a treaty or other agreement. The Musqueam, Squamish, and Tsleil-Waututh peoples are the original inhabitants of this unceded land."
              >
                unceded
              </Tooltip>
              , stolen{' '}
              <Tooltip
                term="Territory"
                definition="A term used to describe the land that was (and often still is) occupied and stewarded by Indigenous Peoples since time immemorial. Some refer to territory as homelands."
              >
                territory
              </Tooltip>
              {' '}of the <Pronunciation name="Musqueam" pronunciation="mus-kwee-um">Musqueam</Pronunciation>, <Pronunciation name="Squamish" pronunciation="squa-mish">Squamish</Pronunciation>, and <Pronunciation name="Tsleil-Waututh" pronunciation="sail-wha-tooth">Tsleil-Waututh</Pronunciation> Nations; the unceded, stolen territory of the Lkwungen People, also known as the <Pronunciation name="Songhees" pronunciation="song-geez">Songhees</Pronunciation> and <Pronunciation name="Esquimalt" pronunciation="es-kwai-malt">Esquimalt</Pronunciation>{' '}
              <Tooltip
                term="First Nation"
                definition="Refers to a community, a band, or nation. First Peoples is also an acceptable term for First Nations people. Band or nation may also be used, depending on community preference."
              >
                First Nation
              </Tooltip>
              ; and the <Pronunciation name="Stz'uminus" pronunciation="sha-main-us">Stz'uminus</Pronunciation> First Nation also apart of the Coast Salish People. We are honored to be here as guests on this land that{' '}
              <Tooltip
                term="Indigenous"
                definition="Indigenous Peoples is the broadest term of identity encompassing First Nations, Status and non-Status identity, Inuit, and Metis peoples in Canada. It refers to people who are the original inhabitants of a particular region and who share ancestral ties to the lands and natural resources where they live, occupy, or from which they have been displaced."
              >
                Indigenous
              </Tooltip>
              {' '}peoples have cared for and continue to care for.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-200 cursor-default opacity-0 animate-[fadeInUp_0.6s_ease-out_0.2s_forwards]">
              We invite you to take a moment to think about your relation to the place you live, work, and interact. This is our inquiry to honor the past and present and to stay connected to decolonization practices.
            </p>

            <p className="text-sm text-gray-500 italic opacity-0 animate-[fadeInUp_0.6s_ease-out_0.3s_forwards]">
              (Updated November 2024)
            </p>
          </div>

          <div className="mt-12 bg-gray-50 border border-gray-200 rounded-lg">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-100 transition-colors duration-200"
            >
              <div>
                <h2 className="text-xl font-bold text-gray-900">Terms to better understand</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {isExpanded
                    ? 'Click to collapse definitions'
                    : 'Hover over underlined terms for definitions and pronunciations'}
                </p>
              </div>
              {isExpanded ? (
                <ChevronUp className="w-6 h-6 text-[#564090] flex-shrink-0" />
              ) : (
                <ChevronDown className="w-6 h-6 text-[#564090] flex-shrink-0" />
              )}
            </button>

            {isExpanded && (
              <div className="px-6 pb-6 space-y-4 text-sm border-t border-gray-200 pt-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Unceded</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Unceded means that the land was never legally ceded, or given up to the Crown, through a treaty or other agreement.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Territory</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A term used to describe the land that was (and often still is) occupied and stewarded by Indigenous Peoples since time immemorial. Some refer to territory as homelands.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-1">First Nation</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Refers to a community, a band, or nation. First Peoples is also an acceptable term for First Nations people. Band or nation may also be used, depending on community preference.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Indigenous</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Indigenous Peoples is the broadest term of identity encompassing First Nations, Status and non-Status identity, Inuit, and Metis peoples in Canada. It refers to people who are the original inhabitants of a particular region and who share ancestral ties to the lands and natural resources where they live, occupy, or from which they have been displaced.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Interactive Territories Map</h2>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#564090]" />
                  Select Territories
                </h3>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={selectAll}
                      className="px-3 py-1.5 text-sm font-medium rounded-md bg-[#564090] text-white hover:bg-[#463177] transition-colors"
                    >
                      All
                    </button>
                    <button
                      onClick={clearAll}
                      className="px-3 py-1.5 text-sm font-medium rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">By Region</h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => selectRegion('Vancouver')}
                        className="w-full text-left px-3 py-2 text-sm rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        Vancouver Area
                      </button>
                      <button
                        onClick={() => selectRegion('Victoria')}
                        className="w-full text-left px-3 py-2 text-sm rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                      >
                        Victoria Area
                      </button>
                      <button
                        onClick={() => selectRegion('Ladysmith')}
                        className="w-full text-left px-3 py-2 text-sm rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                      >
                        Ladysmith Area
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Individual Nations</h4>
                    <div className="space-y-2">
                      {territories.map(territory => (
                        <label
                          key={territory.id}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
                        >
                          <input
                            type="checkbox"
                            checked={selectedTerritories.includes(territory.id)}
                            onChange={() => toggleTerritory(territory.id)}
                            className="w-4 h-4 rounded border-gray-300 text-[#564090] focus:ring-[#564090]"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: territory.color }}
                              />
                              <span className="text-sm font-medium text-gray-900">
                                {territory.displayName}
                              </span>
                            </div>
                            <span className="text-xs text-gray-500 ml-5">
                              {territory.name}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800 leading-relaxed">
                  <strong className="block mb-1">How to use:</strong>
                  Select one or more territories to view them on the map. The map will automatically zoom to show your selection.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
                <TerritoryMap
                  selectedTerritories={selectedTerritories}
                  onTerritoryToggle={toggleTerritory}
                />
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Disclaimer: This map is provided by Native Land Digital as an educational tool. It does not represent or intend to represent official or legal boundaries of any Indigenous nations.
                </p>
                <p className="text-xs text-gray-400">
                  Map and data © Native Land Digital (native-land.ca).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
