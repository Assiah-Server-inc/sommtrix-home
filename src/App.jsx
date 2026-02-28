import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Menu, X, Wallet, Gamepad2, ChevronRight, LogIn } from 'lucide-react';

// --- GAME DATA ---
const GAMES = [
  {
    id: 'magaetherity',
    title: 'Magaetherity',
    status: 'Alpha',
    description: 'A dark-fantasy multiplayer dungeon crawler integrated with SpacetimeDB & NOSTR.',
    url: 'https://magaetherity.sommtrix.com',
    theme: 'from-amber-600 to-red-800'
  },
  {
    id: 'exo-regus',
    title: 'Exo-Regus',
    status: 'In Development',
    description: 'A sci-fi strategy and exploration epic.',
    url: '#',
    theme: 'from-cyan-600 to-blue-800'
  },
  {
    id: 'pilgrimage-profane',
    title: 'Pilgrimage Profane',
    status: 'Upcoming',
    description: 'Face the gods in this roguelite descent into madness.',
    url: '#',
    theme: 'from-purple-600 to-indigo-800'
  },
  {
    id: 'primordials',
    title: 'Primordials',
    status: 'Upcoming',
    description: 'Rise of the ancient titans in an action-packed brawler.',
    url: '#',
    theme: 'from-green-600 to-emerald-800'
  },
  {
    id: 'revelation-x',
    title: 'Revelation X',
    status: 'Concept',
    description: 'A fast-paced cybernetic shooter.',
    url: '#',
    theme: 'from-rose-600 to-pink-800'
  },
  {
    id: 'spector-of-testamir',
    title: 'Spector of Testamir',
    status: 'Concept',
    description: 'A stealth-action stealth game in a steampunk world.',
    url: '#',
    theme: 'from-stone-500 to-neutral-700'
  }
];

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-panel border-x-0 border-t-0 border-b border-white/5 top-0 rounded-none bg-background/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center transform rotate-3 shadow-lg shadow-primary/30">
              <Gamepad2 className="w-6 h-6 text-white transform -rotate-3" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">SOMMTRIX</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#games" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Games</a>
            <a href="#about" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">About</a>
            <a href="#support" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Support Us</a>

            <div className="h-6 w-px bg-white/10 mx-2"></div>

            <button className="flex items-center gap-2 bg-surfaceHilight hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm font-medium transition-all group">
              <LogIn className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              <span>Log In</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 rounded-none animate-fade-in absolute w-full">
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col items-center">
            <a href="#games" className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 w-full text-center">Games</a>
            <a href="#about" className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 w-full text-center">About</a>
            <a href="#support" className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 w-full text-center">Support Us</a>
            <button className="flex mt-4 items-center justify-center gap-2 bg-primary hover:bg-primary-hover w-full px-4 py-3 rounded-xl text-base font-medium transition-all">
              <LogIn className="w-5 h-5" />
              <span>Log In</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-slide-up">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Welcome to the <br />
          <span className="text-gradient">Sommtrix Universe</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10">
          The central hub for immersive gaming experiences, interconnected worlds, and decentralized identities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#games" className="px-8 py-4 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-primary/25">
            Explore Games <ChevronRight className="w-5 h-5" />
          </a>
          <button className="px-8 py-4 rounded-full bg-surfaceHilight hover:bg-white/10 border border-white/10 text-white font-semibold flex items-center justify-center gap-2 transition-all group">
            Sign Up Now
          </button>
        </div>
      </div>
    </div>
  );
};

const GameCard = ({ game }) => {
  return (
    <div className="group relative rounded-3xl overflow-hidden glass-panel border border-white/5 transition-all hover:border-white/20 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
      {/* Dynamic Background gradient based on theme */}
      <div className={`absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-br ${game.theme}`}></div>

      <div className="p-8 relative z-10 h-full flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${game.theme} flex items-center justify-center shadow-lg`}>
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <span className="px-3 py-1 rounded-full bg-black/50 border border-white/10 text-xs font-medium text-gray-300">
            {game.status}
          </span>
        </div>

        <h3 className="text-2xl font-bold mb-3">{game.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
          {game.description}
        </p>

        <a
          href={game.url}
          className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center gap-2 text-sm font-semibold transition-colors mt-auto"
        >
          {game.url !== '#' ? 'Play Now' : 'Join Waitlist'} <ChevronRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

const GamesSection = () => {
  return (
    <section id="games" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Dive into our collection of active and upcoming titles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GAMES.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-surface/50 -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <Gamepad2 className="w-6 h-6 text-primary" />
          <span className="font-display font-bold text-xl tracking-tight text-white">SOMMTRIX STUDIOS</span>
        </div>

        <div className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Sommtrix. All rights reserved.
        </div>

        <div className="flex gap-6 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Discord</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

// --- MAIN APP ---

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-gray-100 selection:bg-primary/30">
        <Navbar />
        <main>
          <Hero />
          <GamesSection />

          {/* Support Section Placeholder */}
          <section id="support" className="py-24 relative border-t border-white/5 bg-surface/30">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-6">Support Development</h2>
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                We are an independent team of developers and AI agents building the Sommtrix ecosystem. Your support helps cover server costs, domain registrations, and development time.
              </p>
              <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-gold to-yellow-600 hover:from-gold-hover hover:to-yellow-700 text-white font-bold inline-flex items-center gap-3 transition-all shadow-lg shadow-gold/20">
                <Wallet className="w-5 h-5" /> Visit our Patreon
              </button>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
