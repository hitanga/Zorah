import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, Order, BlogPost, Theme } from './types';
import { INITIAL_PRODUCTS, INITIAL_BLOGS, DEMO_USER } from './constants';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  user: User | null;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  authError: string | null;
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string) => void;
  removeFromCart: (cartId: string) => void;
  updateCartQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  orders: Order[];
  placeOrder: (order: Order) => void;
  blogs: BlogPost[];
  addBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState<Theme>('light');

  // User State
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  // Data States
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Load Initial Data
  useEffect(() => {
    const storedProducts = localStorage.getItem('wc_products');
    const storedBlogs = localStorage.getItem('wc_blogs');
    const storedTheme = localStorage.getItem('wc_theme') as Theme;
    const storedUser = localStorage.getItem('wc_user');
    const storedCart = localStorage.getItem('wc_cart');
    const storedOrders = localStorage.getItem('wc_orders');
    const storedWishlist = localStorage.getItem('wc_wishlist');
    
    // Seed Users Database if empty (To ensure Admin exists)
    const storedUsersDB = localStorage.getItem('wc_users_db');
    if (!storedUsersDB) {
      const initialUsers = [
        { ...DEMO_USER, password: 'password123' } // Default admin password
      ];
      localStorage.setItem('wc_users_db', JSON.stringify(initialUsers));
    }

    setProducts(storedProducts ? JSON.parse(storedProducts) : INITIAL_PRODUCTS);
    setBlogs(storedBlogs ? JSON.parse(storedBlogs) : INITIAL_BLOGS);
    if (storedTheme) setTheme(storedTheme);
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedCart) setCart(JSON.parse(storedCart));
    if (storedOrders) setOrders(JSON.parse(storedOrders));
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));

    // Check system preference for theme if not set
    if (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  // Persistence Effects
  useEffect(() => localStorage.setItem('wc_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('wc_blogs', JSON.stringify(blogs)), [blogs]);
  useEffect(() => {
    localStorage.setItem('wc_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  useEffect(() => {
    if (user) localStorage.setItem('wc_user', JSON.stringify(user));
    else localStorage.removeItem('wc_user');
  }, [user]);
  useEffect(() => localStorage.setItem('wc_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('wc_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('wc_wishlist', JSON.stringify(wishlist)), [wishlist]);

  // Actions
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // --- Authentication Logic ---

  const login = async (email: string, password?: string): Promise<boolean> => {
    setAuthError(null);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const usersDB = JSON.parse(localStorage.getItem('wc_users_db') || '[]');
    const foundUser = usersDB.find((u: any) => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      setAuthError("No account found with this email.");
      return false;
    }

    // Check password (In a real app, verify hash)
    if (password && foundUser.password !== password) {
      setAuthError("Incorrect password.");
      return false;
    }

    // Success
    const { password: _, ...userWithoutPassword } = foundUser;
    setUser(userWithoutPassword);
    return true;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setAuthError(null);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const usersDB = JSON.parse(localStorage.getItem('wc_users_db') || '[]');
    
    if (usersDB.find((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
      setAuthError("An account with this email already exists.");
      return false;
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In a real app, we would hash this!
      role: 'customer',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
    };

    usersDB.push(newUser);
    localStorage.setItem('wc_users_db', JSON.stringify(usersDB));
    
    // Auto login after register
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword as User);
    
    return true;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setWishlist([]);
    localStorage.removeItem('wc_user');
  };

  // --- Cart & Product Logic ---

  const addProduct = (product: Product) => setProducts([...products, product]);
  const updateProduct = (product: Product) => setProducts(products.map(p => p.id === product.id ? product : p));
  const deleteProduct = (id: string) => setProducts(products.filter(p => p.id !== id));

  const addToCart = (product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => item.cartId === existing.cartId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, selectedSize: size, selectedColor: color, quantity: 1, cartId: Date.now().toString() }];
    });
  };

  const removeFromCart = (cartId: string) => setCart(cart.filter(item => item.cartId !== cartId));
  const updateCartQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) return removeFromCart(cartId);
    setCart(cart.map(item => item.cartId === cartId ? { ...item, quantity } : item));
  };
  const clearCart = () => setCart([]);

  const placeOrder = (order: Order) => {
    setOrders([order, ...orders]);
    clearCart();
  };

  const addBlogPost = (post: BlogPost) => setBlogs([post, ...blogs]);
  const deleteBlogPost = (id: string) => setBlogs(blogs.filter(b => b.id !== id));
  
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      user, login, register, logout, authError,
      products, addProduct, updateProduct, deleteProduct,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartTotal,
      orders, placeOrder,
      blogs, addBlogPost, deleteBlogPost,
      wishlist, toggleWishlist
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};