import React from 'react';
import { Plus, Minus, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onProductClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick }) => {
  const { cart, addToCart, updateQuantity } = useCart();

  const cartItem = cart.items.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleIncrement = () => {
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1);
    } else {
      updateQuantity(product.id, 0);
    }
  };

  const handleCardClick = () => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card flex flex-col h-full group !rounded-[1.5rem] border-slate-200/70 bg-white/85 backdrop-blur-md overflow-hidden cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative overflow-hidden aspect-square rounded-t-[1.5rem]">
        <motion.img
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {product.discount && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-4 left-4 bg-red-500 text-white text-[11px] px-3 py-1 rounded-full font-black shadow-lg shadow-red-500/30 ring-4 ring-white/20"
          >
            {product.discount}% OFF
          </motion.div>
        )}

        <motion.div
          whileHover={{ rotate: 15, scale: 1.2 }}
            className="absolute top-4 right-4 glass-card bg-white/85 border-slate-200/70 p-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-xl"
        >
          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
        </motion.div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[4px] flex items-center justify-center p-6 text-center">
            <span className="text-white font-black uppercase tracking-[0.2em] text-[10px] bg-black/60 px-4 py-2 rounded-full border border-white/20">Sold Out</span>
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex-col">
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-700/70 leading-none">{product.category}</span>
            <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
              <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
              <span>{product.rating}</span>
            </div>
          </div>
          <h3 className="font-black text-slate-900 text-base leading-[1.2] mb-1 line-clamp-2 tracking-tight group-hover:text-green-700 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs font-semibold text-slate-400/80">{product.weight}</p>
        </div>

        <div className="mt-auto">
          <div className="flex items-end justify-between mb-5">
            <div className="flex flex-col">
              <span className="text-xl font-black text-slate-950 tracking-tighter">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through font-bold">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
          </div>

          {product.inStock && (
            <div className="relative h-10">
              <AnimatePresence mode="wait">
                {quantity === 0 ? (
                  <motion.button
                    key="add"
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -10 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleAddToCart();
                    }}
                    className="w-full h-full bg-green-600 text-white rounded-2xl text-[11px] font-black hover:bg-green-700 transition-all flex items-center justify-center space-x-3 shadow-[0_10px_20px_-5px_rgba(5,150,105,0.4)]"
                  >
                    <Plus className="h-4 w-4 stroke-[3]" />
                    <span className="tracking-widest uppercase">Add to Cart</span>
                  </motion.button>
                ) : (
                  <motion.div
                    key="quantity"
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-between h-full bg-slate-950 text-white rounded-xl overflow-hidden shadow-2xl"
                  >
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={(event) => {
                        event.stopPropagation();
                        handleDecrement();
                      }}
                      className="p-4 hover:bg-slate-800 transition-colors"
                    >
                      <Minus className="h-4 w-4 stroke-[3]" />
                    </motion.button>
                    <motion.span
                      key={quantity}
                      initial={{ y: 5, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="font-black text-sm tabular-nums tracking-wider"
                    >
                      {quantity}
                    </motion.span>
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={(event) => {
                        event.stopPropagation();
                        handleIncrement();
                      }}
                      className="p-4 hover:bg-slate-800 transition-colors"
                    >
                      <Plus className="h-4 w-4 stroke-[3]" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;


