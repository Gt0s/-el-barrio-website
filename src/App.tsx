import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, ArrowRight, Map, Instagram, Flame, Star, X, Menu as MenuIcon } from 'lucide-react';
import Menu from './components/Menu';

type Tab = 'home' | 'menu' | 'about' | 'reviews' | 'offers';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

function getStoreStatus() {
  const now = new Date();
  const athensTimeStr = now.toLocaleString('en-US', { timeZone: 'Europe/Athens' });
  const athensDate = new Date(athensTimeStr);

  const day = athensDate.getDay();
  const hours = athensDate.getHours();
  const minutes = athensDate.getMinutes();
  const currentMinutes = hours * 60 + minutes;

  const OPEN_TIME = 13 * 60;
  const CLOSE_TIME = 2 * 60;

  let isOpen = false;
  if (day === 1) { // Monday
    if (currentMinutes < CLOSE_TIME) isOpen = true;
  } else {
    if (currentMinutes >= OPEN_TIME || currentMinutes < CLOSE_TIME) isOpen = true;
  }

  if (isOpen) return { isOpen: true, diffHours: 0, diffMinutes: 0 };

  let minutesUntilOpen = 0;
  if (day === 1) { // Monday
    minutesUntilOpen = (24 * 60 - currentMinutes) + OPEN_TIME;
  } else {
    if (currentMinutes >= CLOSE_TIME && currentMinutes < OPEN_TIME) {
      minutesUntilOpen = OPEN_TIME - currentMinutes;
    } else {
      minutesUntilOpen = (24 * 60 - currentMinutes) + OPEN_TIME;
    }
  }

  const diffHours = Math.floor(minutesUntilOpen / 60);
  const diffMinutes = minutesUntilOpen % 60;

  return { isOpen: false, diffHours, diffMinutes };
}

function StoreStatus({ delay = 0 }: { delay?: number }) {
  const [status, setStatus] = useState(getStoreStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getStoreStatus());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  if (status.isOpen) {
    return (
      <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ duration: 0.6, delay }} className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm mb-8 shadow-lg shadow-black/20">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
        </span>
        <span className="text-sm font-medium text-zinc-200">Ανοιχτά τώρα</span>
      </motion.div>
    );
  }

  return (
    <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ duration: 0.6, delay }} className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm mb-8 shadow-lg shadow-black/20">
      <span className="relative flex h-2.5 w-2.5">
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
      </span>
      <span className="text-sm font-medium text-zinc-200">
        Ανοίγει σε {status.diffHours > 0 ? `${status.diffHours}ώρ ` : ''}{status.diffMinutes}λ
      </span>
    </motion.div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(() => !localStorage.getItem('cookie_consent'));
  const phoneNumber = "2610337793";
  const mapsLink = "https://maps.app.goo.gl/kHX1QCvAuRRi2D4S9";
  const address = "Ανθείας 205, Πάτρα 263 32";

  return (
    <div 
      className="h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-50 font-sans selection:bg-primary selection:text-white relative flex flex-col"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 [transform:translateZ(0)]">
        <img
          src="https://lh3.googleusercontent.com/p/AF1QipOKdhenK82PfPhhRj9J7z0Qx_ym2TS2SL8StGex=w1920-h1080-k-no"
          alt="EL BARRIO Street Food"
          className="absolute inset-0 w-full h-full object-cover object-[center_40%] opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/80 to-zinc-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] sm:w-[800px] sm:h-[800px] bg-primary/20 rounded-full blur-[60px] sm:blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-transparent shrink-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => { setActiveTab('home'); setIsMobileMenuOpen(false); }} className="focus:outline-none">
            <Logo className="text-[2rem]" />
          </button>
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="text-zinc-300 hover:text-white p-2 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

          {/* Right Side Group (Desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Desktop Menu */}
            <div className="flex items-center gap-8 font-semibold text-sm">
              {[
                { id: 'menu', label: 'Μενού' },
                { id: 'about', label: 'Σχετικά με εμάς' },
                { id: 'reviews', label: 'Κριτικές' },
                { id: 'offers', label: 'Προσφορές' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as Tab)}
                  className={`relative py-1 transition-colors ${activeTab === item.id ? 'text-white' : 'text-zinc-300 hover:text-primary'}`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-6">
              <a 
                href="https://www.instagram.com/elbarrio__streetfood/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-20 left-0 right-0 bg-black/90 backdrop-blur-md border-b border-zinc-800 p-6 flex flex-col gap-6 lg:hidden z-50 shadow-2xl"
            >
              <div className="flex flex-col font-semibold text-lg divide-y divide-zinc-700/60">
                {[
                  { id: 'menu', label: 'Μενού' },
                  { id: 'about', label: 'Σχετικά με εμάς' },
                  { id: 'reviews', label: 'Κριτικές' },
                  { id: 'offers', label: 'Προσφορές' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as Tab);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left py-3 transition-colors ${activeTab === item.id ? 'text-primary' : 'text-zinc-300 hover:text-white'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="h-px w-full bg-zinc-800" />
              <div className="flex items-center gap-6">
                <a 
                  href="https://www.instagram.com/elbarrio__streetfood/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-2 text-base font-semibold hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  {phoneNumber}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 overflow-y-auto flex flex-col items-center justify-start sm:justify-center p-4 pt-8 sm:pt-4 md:p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl w-full flex flex-col items-center text-center mt-4 sm:mt-0"
            >
              <motion.div variants={fadeIn} initial="initial" animate="animate" className="flex items-center justify-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-6">
                <motion.div
                  animate={{ opacity: [1, 0.6, 1, 0.8, 1], scale: [1, 1.1, 0.95, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  <Flame className="w-4 h-4" />
                </motion.div>
                <span>Premium Street Food in Patra</span>
              </motion.div>
              
              <motion.h1 variants={fadeIn} initial="initial" animate="animate" transition={{ duration: 0.6, delay: 0 }} className="mb-8 flex justify-center">
                <Logo className="text-[5.4rem] sm:text-[8.1rem] md:text-[9.9rem] lg:text-[11.7rem] items-center" />
              </motion.h1>

              <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ duration: 0.6, delay: 0.3 }} className="flex items-center justify-center gap-3 px-5 py-2.5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm mb-4 shadow-lg shadow-black/20">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-white font-bold leading-none">5.0</span>
                  <span className="text-zinc-400 text-sm leading-none font-medium">στο Google</span>
                </div>
              </motion.div>

              <StoreStatus delay={0.6} />
              
              <motion.p 
                className="text-lg md:text-xl text-[#F5F5F5] mb-8 max-w-2xl mx-auto text-center leading-relaxed px-4 select-none bg-transparent border-none outline-none transparent-bg-fix"
                style={{ background: 'transparent', backgroundColor: 'transparent' }}
                variants={{
                  initial: { opacity: 0 },
                  animate: { opacity: 1, transition: { delay: 0.9, staggerChildren: 0.015 } }
                }}
                initial="initial"
                animate="animate"
              >
                {"Ζήστε την αυθεντική γεύση του street food. Από τα signature smashed burgers και τα πληθωρικά hotdogs μας, μέχρι τις γλυκές και αλμυρές κρέπες.".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    className="transparent-bg-fix"
                    style={{ background: 'transparent', backgroundColor: 'transparent' }}
                    variants={{
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 }
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.p>
              
              <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ duration: 0.6, delay: 0.9 }} className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 mb-10 text-sm md:text-base text-zinc-400 font-medium">
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>{address}</span>
                </a>
                <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary shrink-0" />
                  <span>Τρίτη - Κυριακή: 13:00 - 02:00</span>
                </div>
              </motion.div>
              
              <motion.div variants={fadeIn} initial="initial" animate="animate" transition={{ duration: 0.6, delay: 1.2 }} className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto px-4 sm:px-0">
                <motion.button 
                  onClick={() => setActiveTab('menu')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
                  animate={{
                    boxShadow: [
                      "0px 0px 0px 0px rgba(234, 88, 12, 0)",
                      "0px 0px 40px 15px rgba(234, 88, 12, 0.9)",
                      "0px 0px 0px 0px rgba(234, 88, 12, 0)"
                    ],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  Δείτε το Μενού
                </motion.button>
                <a 
                  href={`tel:${phoneNumber}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
                >
                  <Phone className="w-5 h-5" />
                  Καλέστε μας
                </a>
              </motion.div>
            </motion.div>
          )}

          {activeTab !== 'home' && (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-6xl h-full max-h-[800px] bg-transparent rounded-3xl overflow-hidden flex flex-col"
            >
              {/* Header with close button */}
              <div className="flex justify-end items-center p-6 shrink-0 bg-transparent">
                <button onClick={() => setActiveTab('home')} className="p-2 rounded-full bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
                {activeTab === 'menu' && <Menu />}
                {activeTab === 'about' && <AboutContent />}
                {activeTab === 'reviews' && <ReviewsContent />}
                {activeTab === 'offers' && <OffersContent />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-800/50 bg-zinc-950/80 backdrop-blur-sm py-4 px-6 z-20 shrink-0">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm text-center sm:text-left">
            &copy; 2026 El Barrio Street Food. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a 
              href="https://www.instagram.com/elbarrio__streetfood/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="tel:2610337793" 
              className="text-zinc-400 hover:text-primary transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Cookie Consent Banner */}
      <AnimatePresence>
        {showCookieBanner && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="fixed bottom-0 left-0 right-0 z-[200] p-4 sm:p-6"
          >
            <div className="max-w-2xl mx-auto bg-zinc-900/95 backdrop-blur-md border border-zinc-700/60 rounded-2xl px-5 py-4 shadow-2xl flex flex-col sm:flex-row items-center gap-4">
              <p className="text-zinc-300 text-sm flex-1 text-center sm:text-left">
                Χρησιμοποιούμε cookies για καλύτερη εμπειρία.
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => { localStorage.setItem('cookie_consent', 'rejected'); setShowCookieBanner(false); }}
                  className="px-4 py-2 rounded-full text-sm font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors border border-zinc-700"
                >
                  Απόρριψη
                </button>
                <button
                  onClick={() => { localStorage.setItem('cookie_consent', 'accepted'); setShowCookieBanner(false); }}
                  className="px-4 py-2 rounded-full text-sm font-semibold bg-primary hover:bg-orange-400 text-white transition-colors shadow-lg shadow-primary/30"
                >
                  Αποδοχή
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AboutContent() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="order-2 lg:order-1">
        <h2 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tighter mb-6">
          Η Καρδιά του <br />
          <span className="text-[#7dd3fc]">EL</span> <span className="text-primary">BARRIO</span>
        </h2>
        <motion.div 
          className="space-y-6 text-zinc-400 text-base sm:text-lg leading-relaxed select-none bg-transparent border-none outline-none transparent-bg-fix"
          style={{ background: 'transparent', backgroundColor: 'transparent' }}
          variants={{
            initial: { opacity: 1 },
            animate: { opacity: 1, transition: { staggerChildren: 0.015 } }
          }}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <p>
            {"Το ".split("").map((char, index) => (
              <motion.span key={`p1-a-${index}`} className="transparent-bg-fix" style={{ background: 'transparent', backgroundColor: 'transparent' }} variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }}>{char}</motion.span>
            ))}
            <motion.span variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }} className="text-[#7dd3fc] transparent-bg-fix" style={{ background: 'transparent', backgroundColor: 'transparent' }}>El</motion.span>
            <motion.span variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }} className="transparent-bg-fix" style={{ background: 'transparent', backgroundColor: 'transparent' }}> </motion.span>
            <motion.span variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }} className="text-primary transparent-bg-fix" style={{ background: 'transparent', backgroundColor: 'transparent' }}>Barrio</motion.span>
            {" άνοιξε τις πόρτες του στην Πάτρα τον Μάρτιο του 2026 με έναν στόχο: να φέρει αυθεντική street food εμπειρία στην πόλη.".split("").map((char, index) => (
              <motion.span key={`p1-b-${index}`} className="transparent-bg-fix" style={{ background: 'transparent', backgroundColor: 'transparent' }} variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }}>{char}</motion.span>
            ))}
          </p>
          <p>
            {"Από τα signature smashed burgers μέχρι τα πληθωρικά hot dogs, τις τραγανές κρέπες και τα club sandwiches — όλα φτιαγμένα με φρέσκα υλικά, κάθε μέρα.".split("").map((char, index) => (
              <motion.span key={`p2-${index}`} className="transparent-bg-fix" style={{ background: 'transparent', backgroundColor: 'transparent' }} variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }}>{char}</motion.span>
            ))}
          </p>
        </motion.div>
        
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 border-t border-zinc-800">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <CircularProgress />
            <div className="text-sm text-zinc-500 uppercase tracking-wider font-semibold mt-4">Φρεσκα Υλικα</div>
          </div>
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <FlipClock />
            <div className="text-sm text-zinc-500 uppercase tracking-wider font-semibold mt-4">Χειροποιητα Μπιφτεκια</div>
          </div>
        </div>
      </div>
      
      <div className="relative aspect-square rounded-3xl overflow-hidden bg-transparent order-1 lg:order-2">
        <img 
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&auto=format&fit=crop" 
          alt="Delicious Smashed Burger" 
          className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
      </div>
    </div>
  );
}

function OffersContent() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center px-10 py-12 rounded-3xl bg-zinc-900/80 border border-zinc-700/60 shadow-2xl max-w-lg w-full"
      >
        <div className="text-5xl mb-6">🔥</div>
        <h2 className="text-3xl font-bold text-white mb-3">Προσφορές</h2>
        <p className="text-xl text-zinc-300 font-semibold">Συντομα κοντά σας! 🔥</p>
        <p className="text-zinc-500 text-sm mt-3">Μείνετε συντονισμένοι για αποκλειστικές προσφορές.</p>
      </motion.div>
    </div>
  );
}

function ReviewsContent() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews');
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch reviews');
        setReviews(data.reviews || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Reviews fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <div className="space-y-8 w-full max-w-full overflow-hidden">
      <div className="text-center mb-12">
        <motion.h2 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="font-display text-5xl md:text-6xl font-black uppercase text-primary mb-6 tracking-tight"
        >
          ΚΡΙΤΙΚΕΣ
        </motion.h2>
        <motion.p 
          className="text-zinc-400 text-lg max-w-2xl mx-auto mb-8"
          variants={{
            initial: { opacity: 1 },
            animate: { opacity: 1, transition: { staggerChildren: 0.015 } }
          }}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {"Μην πιστεύετε μόνο εμάς. Δείτε τι έχει να πει η γειτονιά μας.".split("").map((char, index) => (
            <motion.span key={index} variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }}>{char}</motion.span>
          ))}
        </motion.p>

        {!loading && !error && reviews.length > 0 && (
          <motion.div 
            variants={fadeIn}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2"
          >
            <span className="text-3xl font-bold text-white">5.0</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <span className="text-zinc-400 text-base ml-2">({reviews.length} κριτικές)</span>
          </motion.div>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : error ? (
        <div className="text-center text-red-500 py-8">
          <p>Unable to load reviews at this time.</p>
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center text-zinc-500 py-8">
          <p>No reviews found.</p>
        </div>
      ) : (
        <div className="relative w-full flex flex-col items-center">
          <div className="w-full overflow-hidden relative">
            <motion.div 
              className="flex gap-6 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: reviews.length * 8 }}
            >
              {[...reviews, ...reviews].map((review, index) => (
                <div key={index} className="shrink-0 w-[85vw] sm:w-[350px] md:w-[400px]">
                  <ReviewCard 
                    name={review.author_name} 
                    text={review.text} 
                    rating={review.rating}
                    time={review.relative_time_description}
                    photoUrl={review.profile_photo_url}
                  />
                </div>
              ))}
            </motion.div>
            {/* Fading edges for carousel effect */}
            <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-zinc-950 to-transparent pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-zinc-950 to-transparent pointer-events-none" />
          </div>
          
          <div className="mt-12">
            <motion.a 
              href="https://maps.app.goo.gl/kHX1QCvAuRRi2D4S9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
              animate={{
                boxShadow: [
                  "0px 0px 0px 0px rgba(234, 88, 12, 0)",
                  "0px 0px 40px 15px rgba(234, 88, 12, 0.9)",
                  "0px 0px 0px 0px rgba(234, 88, 12, 0)"
                ],
                scale: [1, 1.05, 1]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              Γράψε μια κριτική
            </motion.a>
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewCard({ name, text, rating, time, photoUrl }: { name: string, text: string, rating: number, time: string, photoUrl: string }) {
  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  
  return (
    <div className="bg-zinc-900/50 rounded-3xl p-8 flex flex-col h-full border border-zinc-800/50 hover:border-primary/30 transition-colors">
      <div className="flex gap-1 text-primary mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-5 h-5 ${i < rating ? 'fill-current' : 'text-zinc-700'}`} />
        ))}
      </div>
      <p className="text-zinc-300 text-lg leading-relaxed mb-8 flex-grow line-clamp-6">"{text}"</p>
      <div className="flex items-center gap-4 mt-auto">
        {photoUrl ? (
          <img src={photoUrl} alt={name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center font-bold text-zinc-400">{initials}</div>
        )}
        <div>
          <div className="font-bold text-white line-clamp-1">{name}</div>
          <div className="text-sm text-zinc-500">{time || 'Customer'}</div>
        </div>
      </div>
    </div>
  );
}

function CircularProgress() {
  return (
    <div className="relative w-20 h-20 mb-4 flex-shrink-0">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="80%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="transparent"
          stroke="currentColor"
          strokeWidth="4"
          className="text-zinc-800"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="40"
          fill="transparent"
          stroke="url(#progressGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 40}
          initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-lg font-black text-white">100%</span>
      </div>
    </div>
  );
}

function FlipLetter({ letter, delay }: { letter: string, delay: number }) {
  return (
    <div className="relative w-8 sm:w-10 h-12 sm:h-14 bg-white rounded shadow-md text-zinc-900 font-display font-black text-2xl sm:text-3xl flex items-center justify-center">
      {/* Top Half */}
      <div className="absolute top-0 left-0 right-0 bottom-1/2 bg-zinc-100 rounded-t overflow-hidden flex items-end justify-center border-b border-zinc-300/50">
        <span className="translate-y-[50%]">{letter}</span>
      </div>
      {/* Bottom Half */}
      <div className="absolute top-1/2 left-0 right-0 bottom-0 bg-zinc-50 rounded-b overflow-hidden flex items-start justify-center">
        <span className="-translate-y-[50%]">{letter}</span>
      </div>
      
      {/* Animated Flap */}
      <motion.div 
        className="absolute top-0 left-0 right-0 bottom-1/2 bg-zinc-100 rounded-t overflow-hidden flex items-end justify-center origin-bottom border-b border-zinc-300/50 shadow-[0_2px_4px_rgba(0,0,0,0.1)]"
        initial={{ rotateX: 0 }}
        animate={{ rotateX: -180 }}
        transition={{ 
          duration: 0.8, 
          repeat: Infinity, 
          repeatDelay: 3, 
          delay: delay, 
          ease: "easeInOut" 
        }}
        style={{ backfaceVisibility: 'hidden' }}
      >
        <span className="translate-y-[50%]">{letter}</span>
      </motion.div>
      
      {/* Center Line */}
      <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-zinc-900/10 -translate-y-1/2 z-10"></div>
      
      {/* Side pegs */}
      <div className="absolute top-1/2 -left-0.5 w-1 h-2 bg-zinc-300 rounded-r -translate-y-1/2 z-10"></div>
      <div className="absolute top-1/2 -right-0.5 w-1 h-2 bg-zinc-300 rounded-l -translate-y-1/2 z-10"></div>
    </div>
  );
}

function FlipClock() {
  const word = "DAILY";
  return (
    <div className="flex gap-1 sm:gap-1.5 mb-4 perspective-[800px]">
      {word.split('').map((letter, i) => (
        <FlipLetter key={i} letter={letter} delay={i * 0.15} />
      ))}
    </div>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <img 
        src="/logo.png" 
        alt="El Barrio Logo" 
        className="w-[3em] max-w-[140px] sm:max-w-none max-h-[120px] sm:max-h-none h-auto object-contain drop-shadow-2xl shrink-0"
        onError={(e) => {
          // Fallback to text if image is not uploaded yet
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          target.nextElementSibling?.classList.remove('hidden');
        }}
      />
      {/* Fallback CSS Logo (Hidden by default, shown if image fails to load) */}
      <div className="hidden relative flex flex-col items-center pt-[0.2em] max-w-[140px] sm:max-w-none">
        {/* EL */}
        <div 
          className="font-logo text-[#7dd3fc] z-20 absolute -top-[0.1em] left-[0.8em] -rotate-6"
          style={{ 
            fontSize: '0.45em',
            WebkitTextStroke: '0.04em black',
            filter: 'drop-shadow(0.04em 0.04em 0px black)'
          }}
        >
          EL
        </div>
        
        {/* BARRIO */}
        <div className="font-logo relative z-10 text-center">
          {/* The gradient text */}
          <span 
            className="relative z-20 text-transparent bg-clip-text bg-gradient-to-b from-[#fef08a] via-[#f97316] to-[#dc2626]"
          >
            BARRIO
          </span>
          {/* The thick black stroke behind */}
          <span 
            className="absolute left-0 top-0 z-10 text-black"
            style={{ 
               WebkitTextStroke: '0.15em black',
               filter: 'drop-shadow(0.05em 0.05em 0px rgba(0,0,0,1))'
            }}
            aria-hidden="true"
          >
            BARRIO
          </span>
          
        </div>
        {/* STREET FOOD */}
        <span className="font-display font-bold text-[0.25em] tracking-[0.2em] text-primary uppercase leading-none mt-[0.8em] z-20 relative">
          STREET FOO<span style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 35%, 75% 50%, 100% 65%, 100% 100%, 0% 100%)' }}>D</span>
        </span>
      </div>
    </div>
  );
}
