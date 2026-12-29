import React from 'react';
import { X, Star, Store, Truck, MapPin, User } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();

  if (!isOpen || !product) return null;

  const storeName = product.storeName || `${product.brand} Store`;
  const storeAddress = product.storeAddress || 'Near your location';
  const deliveryTime = product.deliveryTime || '25-35 mins';
  const sellerName = product.sellerName || `${product.brand} Seller`;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-black tracking-tight text-slate-900">Product Details</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
            aria-label="Close product details"
          >
            <X className="h-5 w-5 text-slate-600" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-square object-cover rounded-2xl"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                <span>{product.rating}</span>
                <span>({product.reviewCount})</span>
              </div>
            </div>

            <h1 className="text-2xl font-black text-slate-900 mt-2">{product.name}</h1>
            <p className="text-slate-500 mt-1">{product.weight}</p>
            <p className="text-slate-600 mt-4">{product.description}</p>

            <div className="mt-5">
              <div className="flex items-end gap-2">
                <span className="text-3xl font-black text-slate-950">Rs {product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm line-through text-slate-400">Rs {product.originalPrice}</span>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Store className="h-4 w-4 text-slate-500 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Store</p>
                  <p className="text-slate-600">{storeName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-slate-500 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Store Address</p>
                  <p className="text-slate-600">{storeAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="h-4 w-4 text-slate-500 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Delivery Time</p>
                  <p className="text-slate-600">{deliveryTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="h-4 w-4 text-slate-500 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Seller</p>
                  <p className="text-slate-600">{sellerName}</p>
                </div>
              </div>
            </div>

            {product.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] uppercase tracking-widest font-black bg-slate-100 text-slate-600 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <button
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className="mt-6 w-full h-11 rounded-xl bg-green-600 text-white font-black uppercase tracking-widest text-xs hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {product.inStock ? 'Add To Cart' : 'Out Of Stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
