import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  title?: string;
  onProductClick?: (product: Product) => void;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
  }
};

const ProductGrid: React.FC<ProductGridProps> = ({ products, title, onProductClick }) => {
  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center py-20 bg-white/70 backdrop-blur-xl rounded-[3rem] border border-slate-200/70 m-4 shadow-2xl shadow-slate-300/30"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-slate-200 text-9xl mb-8 drop-shadow-2xl"
        >📦</motion.div>
        <p className="text-slate-950 text-3xl font-black tracking-tight mb-2">No products found</p>
        <p className="text-slate-500 text-lg font-medium">Try searching for something else</p>
      </motion.div>
    );
  }

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <h2 className="text-3xl font-black text-slate-950 tracking-tight">{title}</h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[3px] flex-1 bg-gradient-to-r from-green-500/40 via-emerald-400/20 to-transparent ml-12 origin-left rounded-full"
            />
          </motion.div>
        )}
        <motion.div
          key="grid"
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} onProductClick={onProductClick} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ProductGrid;


