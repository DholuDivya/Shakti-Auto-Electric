import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] font-sans text-neutral-900 selection:bg-brand-red selection:text-white">
      <Header />

      <main className="flex-grow">
        <LandingPage />
      </main>

      <Footer />
    </div>
  );
}

export default App;
