import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';

// Sample data for demo purposes
const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Essential White T-Shirt',
    price: 29.99,
    description: 'A premium cotton t-shirt with a perfect fit. Made from 100% organic cotton for ultimate comfort.',
    images: [
      'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'T-Shirts',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Gray'],
    in_stock: true,
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Classic Black Hoodie',
    price: 79.99,
    description: 'Comfortable and stylish hoodie perfect for casual wear. Features a spacious front pocket and adjustable hood.',
    images: [
      'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Hoodies',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray', 'Navy'],
    in_stock: true,
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Premium Denim Jeans',
    price: 89.99,
    description: 'High-quality denim jeans with a modern slim fit. Crafted from premium denim for durability and comfort.',
    images: [
      'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Pants',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Blue', 'Black', 'Gray'],
    in_stock: true,
    featured: false,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Minimalist Watch',
    price: 199.99,
    description: 'Elegant minimalist watch with a clean design. Perfect for both casual and formal occasions.',
    images: [
      'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Silver', 'Gold', 'Black'],
    in_stock: true,
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Comfort Crew Sweater',
    price: 59.99,
    description: 'Soft and cozy crew neck sweater made from premium wool blend. Perfect for layering or wearing alone.',
    images: [
      'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Brown', 'Navy'],
    in_stock: true,
    featured: false,
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Athletic Track Pants',
    price: 49.99,
    description: 'Comfortable athletic pants perfect for workouts or casual wear. Features moisture-wicking fabric.',
    images: [
      'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Pants',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray', 'Navy'],
    in_stock: false,
    featured: false,
    created_at: new Date().toISOString(),
  }
];

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Try to fetch from Supabase first
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          // If Supabase fails, use sample data
          console.log('Using sample data (Supabase not configured)');
          setProducts(sampleProducts);
        } else {
          setProducts(data || sampleProducts);
        }
      } catch (err) {
        // Fallback to sample data
        console.log('Using sample data (fallback)');
        setProducts(sampleProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
};