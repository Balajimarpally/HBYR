import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DesignsPage from './pages/DesignsPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'designs'>('home');

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="min-h-screen">
        {currentPage === 'home' ? <HomePage /> : <DesignsPage />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
