import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import InputForm from './components/InputForm';
import ResultCard from './components/ResultCard';
import Analytics from './components/Analytics';
import { shortenUrl } from './services/api';
import { Link as LinkIcon, QrCode } from 'lucide-react';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleShorten = async (originalUrl) => {
    setLoading(true);
    setError(null);
    try {
      const data = await shortenUrl(originalUrl);
      setResult(data);
    } catch (err) {
      setError('Failed to shorten URL. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#1A1A2E] via-[#16213E] to-[#0F3460] font-sans antialiased text-slate-200 selection:bg-pink-500 selection:text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

        <header className="relative pt-12 pb-6 text-center z-10">
          <Link to="/" className="inline-flex items-center gap-3 mb-4 group">
            <div className="p-3 bg-gradient-to-tr from-pink-500 to-violet-600 rounded-2xl shadow-lg shadow-purple-500/20 transform group-hover:rotate-12 transition-transform duration-300">
              <LinkIcon size={32} className="text-white" />
            </div>
            <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-pink-200 to-indigo-200 tracking-tight">
              QuickLink
            </h1>
          </Link>
          <p className="text-lg text-indigo-200/80 font-medium max-w-lg mx-auto">
            Shorten URLs, Generate QR Codes, and Track Analytics with style.
          </p>
        </header>

        <main className="relative z-10 container mx-auto px-4 py-8 pb-32">
          <Routes>
            <Route path="/" element={
              <div className="flex flex-col items-center">
                <InputForm onShorten={handleShorten} loading={loading} />

                {error && (
                  <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl animate-fade-in">
                    {error}
                  </div>
                )}

                {result && <div className="w-full max-w-2xl"><ResultCard result={result} /></div>}

                {/* Features Grid */}
                {!result && (
                  <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl text-center">
                    <FeatureCard
                      icon={<LinkIcon />}
                      title="Instant Shortening"
                      desc="Create short, memorable links in seconds."
                    />
                    <FeatureCard
                      icon={<QrCode />}
                      title="Smart QR Codes"
                      desc="Auto-generated QR codes providing instant mobile access."
                    />
                    <FeatureCard
                      icon={<div className="font-bold text-xl">1.2k+</div>}
                      title="Real-time Analytics"
                      desc="Track clicks, user locations, and device types."
                    />
                  </div>
                )}
              </div>
            } />
            <Route path="/analytics/:shortCode" element={<Analytics />} />
          </Routes>
        </main>

        <footer className="relative z-10 text-center py-6 text-indigo-300/40 text-sm">
          Built with Spring Boot & React
        </footer>
      </div>
    </Router>
  );
}

const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors backdrop-blur-sm">
    <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-300 mx-auto mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-indigo-200/60 leading-relaxed">{desc}</p>
  </div>
);

export default App;
