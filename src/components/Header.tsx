import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleDropdown = (menu: string) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img src="/CUPE5536_LOGO.png" alt="CUPE 5536" className="h-14 w-auto" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900">CUPE 5536</span>
              <span className="text-xs text-gray-600">BC Harm Reduction Workers</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            <Link to="/" className="px-4 py-2 text-gray-700 hover:text-[#564090] hover:bg-gray-50 rounded-md transition-colors">
              Home
            </Link>

            <div className="relative group">
              <button className="px-4 py-2 text-gray-700 hover:text-[#564090] hover:bg-gray-50 rounded-md transition-colors flex items-center">
                About Us
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-0 w-64 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/about/executive" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Executive and Stewards
                </Link>
                <Link to="/about/history" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Our History
                </Link>
                <Link to="/about/equality" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Equality Statement
                </Link>
                <Link to="/about/land-acknowledgement" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Land Acknowledgement
                </Link>
                <Link to="/about/african-descent" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  International Decade for People of African Descent
                </Link>
              </div>
            </div>

            <Link to="/news" className="px-4 py-2 text-gray-700 hover:text-[#564090] hover:bg-gray-50 rounded-md transition-colors">
              News
            </Link>

            <div className="relative group">
              <button className="px-4 py-2 text-gray-700 hover:text-[#564090] hover:bg-gray-50 rounded-md transition-colors flex items-center">
                Resources
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-0 w-64 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/resources/gmm" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  General Membership Meetings
                </Link>
                <Link to="/resources/collective-agreements" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Collective Agreements
                </Link>
                <Link to="/resources/bylaws" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Bylaws and Expense Report
                </Link>
                <Link to="/resources/benefits" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Benefits
                </Link>
                <Link to="/resources/pensions" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Pensions
                </Link>
                <Link to="/resources/vacation-calculator" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Vacation Calculator
                </Link>
                <Link to="/resources/tetris" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#564090]">
                  Tetris
                </Link>
              </div>
            </div>

            <Link to="/contact" className="px-4 py-2 text-gray-700 hover:text-[#564090] hover:bg-gray-50 rounded-md transition-colors">
              Contact Us
            </Link>
          </nav>

          <button onClick={toggleMenu} className="lg:hidden p-2 text-gray-700 hover:text-[#564090]">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <Link to="/" onClick={toggleMenu} className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              Home
            </Link>

            <div>
              <button
                onClick={() => toggleDropdown('about')}
                className="w-full flex justify-between items-center px-4 py-3 text-gray-700 hover:bg-gray-50"
              >
                About Us
                <ChevronDown className={`h-4 w-4 transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'about' && (
                <div className="bg-gray-50">
                  <Link to="/about/executive" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Executive and Stewards
                  </Link>
                  <Link to="/about/history" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Our History
                  </Link>
                  <Link to="/about/equality" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Equality Statement
                  </Link>
                  <Link to="/about/land-acknowledgement" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Land Acknowledgement
                  </Link>
                  <Link to="/about/african-descent" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    International Decade for People of African Descent
                  </Link>
                </div>
              )}
            </div>

            <Link to="/news" onClick={toggleMenu} className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              News
            </Link>

            <div>
              <button
                onClick={() => toggleDropdown('resources')}
                className="w-full flex justify-between items-center px-4 py-3 text-gray-700 hover:bg-gray-50"
              >
                Resources
                <ChevronDown className={`h-4 w-4 transition-transform ${openDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'resources' && (
                <div className="bg-gray-50">
                  <Link to="/resources/gmm" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    General Membership Meetings
                  </Link>
                  <Link to="/resources/collective-agreements" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Collective Agreements
                  </Link>
                  <Link to="/resources/bylaws" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Bylaws and Expense Report
                  </Link>
                  <Link to="/resources/benefits" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Benefits
                  </Link>
                  <Link to="/resources/pensions" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Pensions
                  </Link>
                  <Link to="/resources/vacation-calculator" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Vacation Calculator
                  </Link>
                  <Link to="/resources/tetris" onClick={toggleMenu} className="block px-8 py-2 text-gray-600 hover:text-[#564090]">
                    Tetris
                  </Link>
                </div>
              )}
            </div>

            <Link to="/contact" onClick={toggleMenu} className="block px-4 py-3 text-gray-700 hover:bg-gray-50">
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
