import React from 'react';
import { X, Plus, Minus, ShoppingBag, Truck, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, onCheckout }) => {
  const { cart, updateQuantity, removeFromCart, getDeliveryFee, getDiscount, getFinalAmount } = useCart();

  const deliveryFee = getDeliveryFee();
  const discount = getDiscount();
  const finalAmount = getFinalAmount();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/40"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div
              initial={{ x: '100%', opacity: 0.5 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.5 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-screen max-w-md"
            >
              <div className="h-full flex flex-col bg-white/95 backdrop-blur-xl shadow-2xl">
                {/* Header */}
                <div className="px-6 py-8 flex items-center justify-between border-b border-slate-200/80 bg-green-600/5">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-600/20">
                      <ShoppingBag className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-900 tracking-tight">Your Basket</h2>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cart.itemCount} Items</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </motion.button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar">
                  <AnimatePresence mode="popLayout">
                    {cart.items.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center h-full text-center"
                      >
                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                          <ShoppingBag className="h-10 w-10 text-slate-200" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2">Basket is empty</h3>
                        <p className="text-sm text-slate-500 font-medium">Add some fresh items to get started</p>
                      </motion.div>
                    ) : (
                      <div className="space-y-6">
                        {/* Delivery Info */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-green-600/5 border border-green-600/15 rounded-xl p-4 flex items-center space-x-4"
                        >
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            <Truck className="h-6 w-6 text-green-600" />
                          </div>
                          <div>
                            <p className="text-sm font-black text-green-900">10-15 Min Delivery</p>
                            <p className="text-xs font-bold text-green-600/60 uppercase tracking-widest">
                              {deliveryFee === 0 ? 'Free Shipping Active' : `₹${deliveryFee} Shipping Fee`}
                            </p>
                          </div>
                        </motion.div>

                        <div className="space-y-4">
                          {cart.items.map((item) => (
                            <motion.div
                              layout
                              key={item.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20, scale: 0.95 }}
                              className="group glass-card bg-white border-slate-100 p-3 rounded-xl transition-all hover:shadow-lg hover:shadow-slate-200/50"
                            >
                              <div className="flex space-x-4">
                                <div className="w-20 h-20 flex-shrink-0 bg-slate-50 rounded-xl overflow-hidden">
                                  <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-1">
                                      {item.product.name}
                                    </h3>
                                    <button
                                      onClick={() => removeFromCart(item.id)}
                                      className="text-slate-300 hover:text-red-500 p-1 transition-colors"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">{item.product.weight}</p>

                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center bg-slate-100 rounded-lg p-1">
                                      <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="p-1 hover:bg-white rounded-md transition-all text-slate-500 hover:text-green-600 shadow-sm shadow-transparent hover:shadow-slate-200"
                                      >
                                        <Minus className="h-3 w-3" />
                                      </button>
                                      <span className="text-xs font-black px-3 text-slate-900 tabular-nums">
                                        {item.quantity}
                                      </span>
                                      <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 hover:bg-white rounded-md transition-all text-slate-500 hover:text-green-600 shadow-sm shadow-transparent hover:shadow-slate-200"
                                      >
                                        <Plus className="h-3 w-3" />
                                      </button>
                                    </div>
                                    <p className="font-black text-slate-900 text-sm italic">
                                      ₹{(item.product.price * item.quantity).toFixed(0)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Checkout Section */}
                {cart.items.length > 0 && (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="px-6 py-8 bg-white border-t border-slate-100 space-y-6"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm font-bold text-slate-500">
                        <span>Items Total</span>
                        <span className="text-slate-900">₹{cart.total.toFixed(0)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-slate-500">
                        <span>Shipping</span>
                        <span className={deliveryFee === 0 ? 'text-green-600 font-black tracking-widest uppercase text-[10px]' : 'text-slate-900'}>
                          {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                        </span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-sm font-bold text-green-600">
                          <span>Special Discount</span>
                          <span>-₹{discount.toFixed(0)}</span>
                        </div>
                      )}
                      <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                        <div className="flex flex-col">
                          <span className="text-xs font-black uppercase tracking-widest text-slate-400">Total Payable</span>
                          <span className="text-3xl font-black text-slate-900 tracking-tighter italic">₹{finalAmount.toFixed(0)}</span>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={onCheckout}
                          className="bg-green-600 text-white py-4 px-8 rounded-xl font-black text-sm uppercase tracking-widest shadow-xl shadow-green-600/20 hover:bg-green-700 transition-colors"
                        >
                          Checkout
                        </motion.button>
                      </div>
                    </div>

                    {cart.total < 199 && (
                      <div className="bg-slate-50 rounded-xl p-3 text-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          Add <span className="text-green-600">₹{(199 - cart.total).toFixed(0)}</span> for free delivery
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;


