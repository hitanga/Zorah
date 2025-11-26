import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context';
import { ShoppingBag, Menu, X, User as UserIcon, LogOut, Sun, Moon, LayoutDashboard, Shirt, ShoppingCart, Settings, FileText, Phone, Heart } from 'lucide-react';
import { Button } from './UI';

export const Navbar: React.FC = () => {
  const { user, cart, theme, toggleTheme, logout, wishlist } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Clothes', path: '/shop' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate('/')}>
             <span className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-purple-600 bg-clip-text text-transparent font-serif">WorldClass</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`${location.pathname === link.path ? 'text-brand-600' : 'text-gray-600 dark:text-gray-300 hover:text-brand-500'} font-medium transition-colors`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 text-gray-500 hover:text-brand-600 dark:text-gray-400">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <Link to="/wishlist" className="relative p-2 text-gray-500 hover:text-brand-600 dark:text-gray-400">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
            
            <Link to="/cart" className="relative p-2 text-gray-500 hover:text-brand-600 dark:text-gray-400">
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-600 rounded-full">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-3 ml-2">
                {user.role === 'admin' && (
                  <Link to="/admin">
                     <Button size="sm" variant="outline">Admin</Button>
                  </Link>
                )}
                <Link to="/account" className="flex items-center space-x-2 group">
                  <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 group-hover:border-brand-500 transition-colors" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden lg:block group-hover:text-brand-600 transition-colors">{user.name}</span>
                </Link>
                <button onClick={logout} className="text-sm text-gray-500 hover:text-red-600 dark:text-gray-400" title="Sign Out"><LogOut size={18} /></button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button size="sm" variant="primary">Login</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" variant="outline">Register</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-4">
             <Link to="/cart" className="relative p-2 text-gray-500">
              <ShoppingBag size={20} />
              {cart.length > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-brand-600 rounded-full"></span>}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-500">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-brand-600 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/wishlist"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-brand-600 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
              </Link>
             <div className="px-3 py-2 border-t border-gray-200 dark:border-gray-700 mt-2 flex items-center justify-between">
                <span className="text-sm text-gray-500">Appearance</span>
                <button onClick={toggleTheme} className="text-gray-500">
                   {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
             </div>
             {user ? (
               <div className="px-3 py-2 space-y-2 bg-gray-50 dark:bg-gray-800 rounded-lg mt-2 mx-2">
                 <div className="flex items-center space-x-3 mb-3 border-b border-gray-200 dark:border-gray-700 pb-3">
                    <img src={user.avatar} className="w-10 h-10 rounded-full" />
                    <div className="overflow-hidden">
                       <p className="font-medium dark:text-white truncate">{user.name}</p>
                       <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                 </div>
                 
                 <Link to="/account" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-2 text-gray-700 dark:text-gray-200 font-medium py-1 hover:text-brand-600">
                    <UserIcon size={16} />
                    <span>My Account</span>
                 </Link>

                 {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-2 text-brand-600 font-medium py-1">
                      <LayoutDashboard size={16} />
                      <span>Admin Dashboard</span>
                    </Link>
                 )}
                 
                 <button onClick={() => { logout(); setIsMenuOpen(false); }} className="flex items-center space-x-2 text-red-500 text-sm font-medium py-1 w-full text-left mt-2">
                   <LogOut size={16} />
                   <span>Sign out</span>
                 </button>
               </div>
             ) : (
               <div className="space-y-2 p-2">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block w-full text-center py-2 text-brand-600 font-medium border border-brand-600 rounded-lg">Login</Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="block w-full text-center py-2 bg-brand-600 text-white font-medium rounded-lg">Register</Link>
               </div>
             )}
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-purple-600 bg-clip-text text-transparent font-serif">WorldClass</span>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              Empowering the next generation of women with style, confidence, and comfort. Premium quality for the world-class girl.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/shop" className="text-base text-gray-500 hover:text-brand-600">All Clothes</Link></li>
              <li><Link to="/shop" className="text-base text-gray-500 hover:text-brand-600">New Arrivals</Link></li>
              <li><Link to="/shop" className="text-base text-gray-500 hover:text-brand-600">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-base text-gray-500 hover:text-brand-600">Our Story</Link></li>
              <li><Link to="/blog" className="text-base text-gray-500 hover:text-brand-600">Blog</Link></li>
              <li><Link to="/contact" className="text-base text-gray-500 hover:text-brand-600">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Stay Connected</h3>
             <div className="mt-4 flex space-x-4">
               {/* Social placeholders */}
               <a href="#" className="text-gray-400 hover:text-brand-500"><span className="sr-only">Instagram</span>📷</a>
               <a href="#" className="text-gray-400 hover:text-brand-500"><span className="sr-only">Facebook</span>fb</a>
               <a href="#" className="text-gray-400 hover:text-brand-500"><span className="sr-only">Twitter</span>x</a>
             </div>
             <div className="mt-4">
                <input type="email" placeholder="Enter your email" className="w-full px-3 py-2 border rounded-md text-sm dark:bg-gray-800 dark:border-gray-700" />
                <Button size="sm" className="mt-2 w-full">Subscribe</Button>
             </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8 text-center">
          <p className="text-base text-gray-400">&copy; 2024 WorldClass. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user || user.role !== 'admin') {
    return <div className="p-8 text-center text-red-500">Access Denied</div>;
  }

  const menu = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Products', icon: Shirt, path: '/admin/products' },
    { name: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
    { name: 'Blog Posts', icon: FileText, path: '/admin/blogs' },
  ];

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg flex-shrink-0 hidden md:block">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Admin Panel</h2>
        </div>
        <nav className="p-4 space-y-1">
          {menu.map((item) => (
             <Link 
               key={item.path} 
               to={item.path}
               className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                 location.pathname === item.path 
                 ? 'bg-brand-50 text-brand-700 dark:bg-gray-700 dark:text-white' 
                 : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
               }`}
             >
               <item.icon className="mr-3 h-5 w-5" />
               {item.name}
             </Link>
          ))}
          <button onClick={() => navigate('/')} className="w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 dark:text-gray-300 mt-8">
             <LogOut className="mr-3 h-5 w-5" /> Back to Site
          </button>
        </nav>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        {children}
      </div>
    </div>
  );
};