import React from 'react';
import { motion } from 'framer-motion';
import { Category } from '../types';

interface CategoryGridProps {
  categories: Category[];
  onCategoryClick: (category: Category) => void;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, onCategoryClick }) => {
  return (
    <div className="py-16 bg-white/55 backdrop-blur-sm border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Shop by Category</h2>
            <p className="text-base text-slate-600 font-medium">Find everything you need in one place</p>
          </div>
          <motion.button
            whileHover={{ x: 5 }}
            className="group flex items-center space-x-2 text-sm font-black text-green-700 uppercase tracking-widest"
          >
            <span>View All</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </motion.button>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              variants={item}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onCategoryClick(category)}
              className="flex flex-col items-center group"
            >
              <div className="w-20 h-20 mb-4 rounded-full bg-white shadow-xl shadow-slate-300/35 border border-slate-200 flex items-center justify-center overflow-hidden group-hover:shadow-2xl group-hover:shadow-green-500/20 group-hover:border-green-500/40 transition-all duration-500">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
              </div>
              <span className="text-[11px] font-black text-slate-700 text-center leading-tight tracking-wider px-1 uppercase group-hover:text-green-700 transition-colors">
                {category.name}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CategoryGrid;


