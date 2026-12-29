import React from 'react';
import { Clock, Truck, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

interface HeroProps {
  onShopClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-emerald-900 to-green-800 text-white pt-28 pb-14 sm:pt-32 sm:pb-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-green-900/50 via-transparent to-green-200/15" />
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-green-300/20 blur-[95px]"
        />
        <motion.div
          animate={{ scale: [1, 1.22, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-emerald-200/20 blur-[110px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-2xl">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-green-300/30 bg-green-500/10 px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <span className="text-[11px] font-black uppercase tracking-[0.18em] text-green-200">10-15 min delivery</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-6 text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Groceries, snacks, and essentials
              <span className="mt-2 block bg-gradient-to-r from-green-200 via-emerald-200 to-green-100 bg-clip-text text-transparent">
                delivered right on time.
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="mt-6 max-w-xl text-base leading-relaxed text-green-50/85 sm:text-lg">
              Experience a smoother way to shop. From fresh produce to daily staples, everything arrives fast with
              reliable quality and clean packaging.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 20px 35px -15px rgba(16, 185, 129, 0.45)' }}
                whileTap={{ scale: 0.98 }}
                onClick={onShopClick}
                className="rounded-2xl bg-green-500 px-7 py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-xl"
              >
                Shop Now
              </motion.button>
              <div className="rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-widest text-green-100">
                Free delivery above Rs 199
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { icon: Clock, label: 'Superfast', sub: '10-15 min' },
                { icon: Truck, label: 'Free Shipping', sub: 'Rs 199+' },
                { icon: Shield, label: 'Assured', sub: '100% Quality' },
              ].map((item, index) => (
                <div key={index} className="rounded-2xl border border-white/20 bg-white/10 p-4">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-green-300/25 bg-green-500/10">
                    <item.icon className="h-5 w-5 text-green-300" />
                  </div>
                  <h4 className="text-sm font-bold text-white">{item.label}</h4>
                  <p className="text-xs font-semibold text-green-100/70">{item.sub}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="relative w-full max-w-lg lg:justify-self-end">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 rounded-[2rem] border border-white/20 bg-white/10 p-3 backdrop-blur-xl shadow-[0_30px_60px_-22px_rgba(0,0,0,0.45)]"
            >
              <div className="overflow-hidden rounded-[1.5rem]">
                <img
                  src="https://dmlib.airindia.com/adobe/assets/urn:aaid:aem:f97de2af-f00c-430c-8eb8-e212bf6bbd21/as/zomato-header-rwd.webp"
                  alt="Fresh groceries"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


