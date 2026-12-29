import React, { useState } from 'react';
import { Search, ShoppingBag, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onSearchChange: (query: string) => void;
  onCartClick: () => void;
  onAuthClick: () => void;
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearchChange, onCartClick, onAuthClick, onLogoClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { cart } = useCart();
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange(query);
  };

  const handleLogoClick = () => {
    setSearchQuery('');
    onSearchChange('');
    onLogoClick();
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-slate-950/75 backdrop-blur-xl shadow-lg border-b border-green-300/15' : 'bg-transparent'
        }`}
    >


      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'h-16' : 'h-24'}`}>
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex-shrink-0 cursor-pointer"
            onClick={handleLogoClick}
          >
            <h1 className={`font-black tracking-tighter transition-all duration-500 ${isScrolled ? 'text-xl text-white' : 'text-3xl text-green-400'}`}>
              Quick<span className={isScrolled ? 'text-green-400' : 'text-white'}>Mart</span>
            </h1>
            {!isScrolled && (
              <p className="text-[9px] uppercase font-black tracking-[0.3em] text-white/40 mt-0.5">EST. 2024</p>
            )}
          </motion.div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-12">
            <motion.div
              layout
              className="relative group"
            >
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors z-10">
                <Search className="h-4 w-4 text-green-300" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                className={`block w-full pl-12 pr-4 py-3 rounded-[1.5rem] leading-5 transition-all duration-500 sm:text-sm text-white placeholder-white/40 focus:outline-none focus:ring-4 focus:ring-green-500/30 ${isScrolled
                  ? 'bg-black/35 border border-white/10 focus:border-green-400/45 focus:bg-black/45'
                  : 'bg-black/30 border border-white/15 backdrop-blur-md shadow-lg focus:bg-black/40 focus:border-green-400/45'
                  }`}
                placeholder="Find fresh essentials..."
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                <kbd className={`hidden sm:inline-flex items-center border rounded-lg px-2 text-[10px] font-black ${isScrolled ? 'border-white/10 text-white/40 bg-white/5' : 'border-white/20 text-white/60 bg-black/20'}`}>
                  ⌘K
                </kbd>
              </div>
            </motion.div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)', y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onAuthClick}
              className={`flex items-center space-x-3 font-black px-5 py-2.5 rounded-2xl transition-all ${isScrolled ? 'text-white' : 'text-white'
                }`}
            >
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/10 shadow-inner group-hover:bg-white/20 transition-colors">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="hidden sm:block text-xs uppercase tracking-widest">
                {user ? (user.name || 'Account') : 'Sign In'}
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 15px 30px -5px rgba(22, 163, 74, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartClick}
                className="flex items-center space-x-3 bg-green-600 text-white px-6 py-3 rounded-[1.5rem] transition-all relative font-black shadow-lg shadow-green-600/20"
              >
              <ShoppingBag className="h-5 w-5" />
              <span className="hidden sm:block text-sm tabular-nums text-white">
                ₹{cart.total.toFixed(0)}
              </span>
              <AnimatePresence>
                {cart.itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-3 -right-2 bg-slate-950 text-white text-[10px] rounded-full h-6 w-6 flex items-center justify-center font-black shadow-2xl border-[3px] border-white"
                  >
                    {cart.itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;


