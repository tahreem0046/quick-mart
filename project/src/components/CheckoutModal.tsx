import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, CreditCard, Truck, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CheckoutAddress {
  id: string;
  type: string;
  address: string;
}

interface PlacedOrderInfo {
  address: string;
  orderId: string;
}

const SAVED_ADDRESSES_KEY = 'quickmart-saved-addresses';

const defaultAddresses: CheckoutAddress[] = [
  { id: 'home', type: 'Home', address: '123 Main Street, Sector 15, Gurgaon, 122001' },
  { id: 'work', type: 'Work', address: '456 Business Park, Cyber City, Gurgaon, 122002' },
];

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [manualAddressName, setManualAddressName] = useState('');
  const [manualAddress, setManualAddress] = useState('');
  const [manualCity, setManualCity] = useState('');
  const [manualPincode, setManualPincode] = useState('');
  const [savedAddresses, setSavedAddresses] = useState<CheckoutAddress[]>(() => {
    try {
      const stored = localStorage.getItem(SAVED_ADDRESSES_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [placedOrderInfo, setPlacedOrderInfo] = useState<PlacedOrderInfo | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const { cart, clearCart, getDeliveryFee, getDiscount, getFinalAmount } = useCart();

  const addresses = [...defaultAddresses, ...savedAddresses];

  const persistSavedAddresses = (updatedAddresses: CheckoutAddress[]) => {
    setSavedAddresses(updatedAddresses);
    localStorage.setItem(SAVED_ADDRESSES_KEY, JSON.stringify(updatedAddresses));
  };

  const getFormattedManualAddress = () =>
    `${manualAddress.trim()}, ${manualCity.trim()} - ${manualPincode.trim()}`;

  const validateManualAddress = () => {
    const validPincode = /^\d{6}$/.test(manualPincode.trim());
    const hasManualAddress = manualAddress.trim().length > 0 && manualCity.trim().length > 0;
    return hasManualAddress && validPincode;
  };

  const saveManualAddress = () => {
    if (!validateManualAddress()) {
      alert('Please enter a complete manual address with a valid 6-digit pincode.');
      return null;
    }

    const finalAddress = getFormattedManualAddress();
    const label = manualAddressName.trim() || `Saved ${savedAddresses.length + 1}`;
    const existingAddress = savedAddresses.find(
      (address) => address.address.toLowerCase() === finalAddress.toLowerCase()
    );

    if (existingAddress) {
      const updatedAddresses = savedAddresses.map((address) =>
        address.id === existingAddress.id ? { ...address, type: label } : address
      );
      persistSavedAddresses(updatedAddresses);
      setSelectedAddress(existingAddress.id);
      return existingAddress.id;
    }

    const newSavedAddress: CheckoutAddress = {
      id: `saved-${Date.now()}`,
      type: label,
      address: finalAddress,
    };

    const updatedAddresses = [newSavedAddress, ...savedAddresses].slice(0, 10);
    persistSavedAddresses(updatedAddresses);
    setSelectedAddress(newSavedAddress.id);
    return newSavedAddress.id;
  };

  const handleDeleteSavedAddress = (id: string) => {
    const updatedAddresses = savedAddresses.filter((address) => address.id !== id);
    persistSavedAddresses(updatedAddresses);
    if (selectedAddress === id) {
      setSelectedAddress('home');
    }
  };

  const handlePlaceOrder = async () => {
    if (selectedAddress === 'manual') {
      if (!validateManualAddress()) {
        return;
      }
      saveManualAddress();
    }

    const finalAddress = selectedAddress === 'manual'
      ? getFormattedManualAddress()
      : addresses.find((address) => address.id === selectedAddress)?.address || 'Selected address';

    setIsPlacingOrder(true);
    setTimeout(() => {
      const generatedOrderId = '#QM' + Math.random().toString(36).substr(2, 9).toUpperCase();
      clearCart();
      setIsPlacingOrder(false);
      setPlacedOrderInfo({
        address: finalAddress,
        orderId: generatedOrderId,
      });
      setShowCelebration(true);
    }, 2000);
  };

  const handleCloseCelebration = () => {
    setShowCelebration(false);
    setPlacedOrderInfo(null);
    onClose();
  };

  const deliveryFee = getDeliveryFee();
  const discount = getDiscount();
  const finalAmount = getFinalAmount();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <AnimatePresence>
            {showCelebration && placedOrderInfo && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 flex items-center justify-center p-4"
              >
                <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm" />

                <motion.div
                  initial={{ scale: 0.8, opacity: 0, y: 30 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 w-full max-w-md rounded-[2rem] bg-white p-8 text-center shadow-2xl border border-green-100"
                >
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                    {[...Array(18)].map((_, index) => (
                      <motion.span
                        key={index}
                        initial={{ y: -30, opacity: 0, x: `${(index % 6) * 20 - 40}%` }}
                        animate={{ y: 320, opacity: [0, 1, 1, 0], rotate: 240 }}
                        transition={{
                          duration: 2.4,
                          delay: index * 0.05,
                          repeat: Infinity,
                          repeatDelay: 0.8,
                          ease: 'easeInOut',
                        }}
                        className={`absolute left-1/2 top-0 h-2.5 w-2.5 rounded-sm ${
                          index % 3 === 0 ? 'bg-green-500' : index % 3 === 1 ? 'bg-yellow-400' : 'bg-emerald-300'
                        }`}
                      />
                    ))}
                  </div>

                  <motion.div
                    initial={{ scale: 0.6, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 14 }}
                    className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-600 text-white shadow-xl shadow-green-600/30"
                  >
                    <span className="text-3xl">✓</span>
                  </motion.div>

                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">Order Placed!</h3>
                  <p className="mt-2 text-sm font-bold uppercase tracking-widest text-green-700">
                    Celebration Time
                  </p>

                  <div className="mt-5 space-y-2 rounded-2xl border border-green-100 bg-green-50/60 p-4 text-left">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-500">Order ID</p>
                    <p className="text-base font-black text-slate-900">{placedOrderInfo.orderId}</p>
                    <p className="pt-2 text-xs font-black uppercase tracking-widest text-slate-500">Delivery Address</p>
                    <p className="text-sm font-semibold text-slate-700">{placedOrderInfo.address}</p>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-slate-600">
                    Your order will be delivered in 10-15 minutes.
                  </p>

                  <button
                    onClick={handleCloseCelebration}
                    className="mt-6 w-full rounded-xl bg-green-600 py-3 text-sm font-black uppercase tracking-widest text-white hover:bg-green-700 transition-colors"
                  >
                    Awesome
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={showCelebration ? undefined : onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="glass-card bg-white/95 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col relative z-20 rounded-[2rem]"
          >
            <div className="flex justify-between items-center p-8 border-b border-slate-100 relative">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Checkout</h2>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Order Summary - 15min Express</p>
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

            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              <div>
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center ml-1">
                  <MapPin className="h-4 w-4 mr-2 text-green-600" />
                  Select Delivery Address
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((address) => (
                    <motion.label
                      key={address.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className={`block p-5 border-2 rounded-2xl cursor-pointer transition-all ${selectedAddress === address.id
                        ? 'border-green-500 bg-green-50/50 shadow-lg shadow-green-600/10'
                        : 'border-slate-100 hover:border-slate-200 bg-slate-50/30'
                        }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        value={address.id}
                        checked={selectedAddress === address.id}
                        onChange={(e) => setSelectedAddress(e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-start space-x-3">
                        <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${selectedAddress === address.id
                          ? 'border-green-600 bg-green-600'
                          : 'border-slate-300'
                          }`}>
                          {selectedAddress === address.id && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                        <div className="w-full">
                          <div className="flex items-start justify-between mb-2">
                            <p className="font-black text-slate-900 leading-none">{address.type}</p>
                            {address.id.startsWith('saved-') && (
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  handleDeleteSavedAddress(address.id);
                                }}
                                className="text-slate-400 hover:text-red-500 transition-colors"
                                aria-label="Delete saved address"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-slate-500 leading-relaxed">{address.address}</p>
                        </div>
                      </div>
                    </motion.label>
                  ))}

                  <motion.label
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`block p-5 border-2 rounded-2xl cursor-pointer transition-all sm:col-span-2 ${selectedAddress === 'manual'
                      ? 'border-green-500 bg-green-50/50 shadow-lg shadow-green-600/10'
                      : 'border-slate-100 hover:border-slate-200 bg-slate-50/30'
                      }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      value="manual"
                      checked={selectedAddress === 'manual'}
                      onChange={(e) => setSelectedAddress(e.target.value)}
                      className="sr-only"
                    />
                    <div className="flex items-start space-x-3">
                      <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${selectedAddress === 'manual'
                        ? 'border-green-600 bg-green-600'
                        : 'border-slate-300'
                        }`}>
                        {selectedAddress === 'manual' && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div className="w-full">
                        <p className="font-black text-slate-900 leading-none mb-2">Manual Address</p>
                        <p className="text-xs font-semibold text-slate-500 leading-relaxed mb-3">Enter your delivery address manually</p>
                        {selectedAddress === 'manual' && (
                          <div className="space-y-3" onClick={(event) => event.stopPropagation()}>
                            <input
                              type="text"
                              value={manualAddressName}
                              onChange={(event) => setManualAddressName(event.target.value)}
                              placeholder="Address Name (Home 2, Hostel, Office)"
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:border-green-500 focus:outline-none"
                            />
                            <input
                              type="text"
                              value={manualAddress}
                              onChange={(event) => setManualAddress(event.target.value)}
                              placeholder="House no, street, landmark"
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:border-green-500 focus:outline-none"
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                value={manualCity}
                                onChange={(event) => setManualCity(event.target.value)}
                                placeholder="City"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:border-green-500 focus:outline-none"
                              />
                              <input
                                type="text"
                                value={manualPincode}
                                onChange={(event) => setManualPincode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                                placeholder="Pincode (6 digits)"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:border-green-500 focus:outline-none"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                const savedId = saveManualAddress();
                                if (savedId) {
                                  alert('Address saved successfully.');
                                }
                              }}
                              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-green-600 text-white text-xs font-black uppercase tracking-wider hover:bg-green-700 transition-colors"
                            >
                              Save Address
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center ml-1">
                    <CreditCard className="h-4 w-4 mr-2 text-green-600" />
                    Payment Method
                  </h3>
                  <div className="space-y-3">
                    {['cod', 'online'].map((method) => (
                      <motion.label
                        key={method}
                        whileHover={{ x: 4 }}
                        className={`block p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === method ? 'border-green-500 bg-green-50/50' : 'border-slate-100 hover:border-slate-200 bg-slate-50/30'}`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="sr-only"
                        />
                        <div className="flex items-center space-x-4">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${paymentMethod === method ? 'border-green-600 bg-green-600' : 'border-slate-300'}`}>
                            {paymentMethod === method && <div className="w-2 h-2 bg-white rounded-full" />}
                          </div>
                          <div>
                            <p className="font-black text-slate-900 text-sm">{method === 'cod' ? 'Cash on Delivery' : 'Pay Online Now'}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{method === 'cod' ? 'In Person' : 'UPI, Cards, Banks'}</p>
                          </div>
                        </div>
                      </motion.label>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-950 text-white rounded-[2rem] p-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Final Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-bold text-slate-400">
                      <span>Subtotal</span>
                      <span className="text-white">Rs {cart.total.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-400">
                      <span>Delivery</span>
                      <span className={deliveryFee === 0 ? 'text-green-500' : 'text-white'}>
                        {deliveryFee === 0 ? 'FREE' : `Rs ${deliveryFee}`}
                      </span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-xs font-bold text-green-500">
                        <span>Savings</span>
                        <span>-Rs {discount.toFixed(0)}</span>
                      </div>
                    )}
                    <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                      <span className="text-xs font-black uppercase tracking-widest">To Pay</span>
                      <span className="text-4xl font-black tracking-tighter italic">Rs {finalAmount.toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 bg-slate-50/30">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
                className="w-full bg-green-600 text-white py-5 px-8 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-green-600/30 hover:bg-green-700 transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                {isPlacingOrder ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-[3px] border-white/30 border-b-white"></div>
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <>
                    <Truck className="h-5 w-5 stroke-[3]" />
                    <span>Confirm Order - Rs {finalAmount.toFixed(0)}</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
