import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Executive from './pages/about/Executive';
import History from './pages/about/History';
import Equality from './pages/about/Equality';
import LandAcknowledgement from './pages/about/LandAcknowledgement';
import AfricanDescent from './pages/about/AfricanDescent';
import News from './pages/News';
import CollectiveAgreements from './pages/resources/CollectiveAgreements';
import Bylaws from './pages/resources/Bylaws';
import Benefits from './pages/resources/Benefits';
import Pensions from './pages/resources/Pensions';
import VacationCalculator from './pages/resources/VacationCalculator';
import GMM from './pages/resources/GMM';
import Tetris from './pages/resources/Tetris';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about/executive" element={<Executive />} />
            <Route path="/about/history" element={<History />} />
            <Route path="/about/equality" element={<Equality />} />
            <Route path="/about/land-acknowledgement" element={<LandAcknowledgement />} />
            <Route path="/about/african-descent" element={<AfricanDescent />} />
            <Route path="/news" element={<News />} />
            <Route path="/resources/collective-agreements" element={<CollectiveAgreements />} />
            <Route path="/resources/bylaws" element={<Bylaws />} />
            <Route path="/resources/benefits" element={<Benefits />} />
            <Route path="/resources/pensions" element={<Pensions />} />
            <Route path="/resources/vacation-calculator" element={<VacationCalculator />} />
            <Route path="/resources/gmm" element={<GMM />} />
            <Route path="/resources/tetris" element={<Tetris />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
