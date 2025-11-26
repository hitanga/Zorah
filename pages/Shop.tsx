import React, { useState, useEffect } from 'react';
import { useApp } from '../context';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button, Input, Badge } from '../components/UI';
import { Product, CartItem } from '../types';
import { Trash2, Plus, Minus, Check, Heart, Package, User, LogOut, Settings } from 'lucide-react';

export const Shop: React.FC = () => {
  const { products, toggleWishlist, wishlist } = useApp();
  const [filtered, setFiltered] = useState<Product[]>(products);
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(200);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  useEffect(() => {
    let result = products;
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }
    result = result.filter(p => p.price <= priceRange);
    setFiltered(result);
  }, [category, priceRange, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8 animate-fade-in font-sans">
      {/* Filters Sidebar */}
      <div className="w-full md:w-64 space-y-8">
        <div>
          <h3 className="font-bold mb-4 dark:text-white font-serif">Categories</h3>
          <div className="space-y-2">
            {categories.map(c => (
              <button 
                key={c} 
                onClick={() => setCategory(c)}
                className={`block w-full text-left px-2 py-1 rounded transition-colors ${category === c ? 'bg-brand-50 text-brand-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-4 dark:text-white font-serif">Max Price: ${priceRange}</h3>
          <input 
            type="range" 
            min="0" 
            max="200" 
            value={priceRange} 
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full accent-brand-600"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold mb-6 font-serif dark:text-white">{category} Collection</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(product => (
            <div key={product.id} className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all relative">
               <Link to={`/product/${product.id}`}>
                <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
               </Link>
              
               <button 
                 onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product.id);
                 }}
                 className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white text-gray-600 transition-colors shadow-sm"
               >
                 <Heart size={18} className={wishlist.includes(product.id) ? "fill-red-500 text-red-500" : ""} />
               </button>

              <div className="p-4">
                <Link to={`/product/${product.id}`}>
                   <h3 className="font-medium text-gray-900 dark:text-white font-serif hover:text-brand-600">{product.name}</h3>
                </Link>
                <p className="text-brand-600 font-semibold mt-1">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-gray-500">No products found matching filters.</div>}
      </div>
    </div>
  );
};

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart, toggleWishlist, wishlist } = useApp();
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    if (product) {
       setMainImage(product.image);
       if (product.sizes.length > 0) setSelectedSize(product.sizes[0]);
       if (product.colors.length > 0) setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (!product) return <div className="p-12 text-center">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 animate-fade-in font-sans">
      <div className="space-y-4">
        <div className="aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden">
          <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="grid grid-cols-4 gap-4">
           {product.images.map((img, i) => (
             <button key={i} onClick={() => setMainImage(img)} className={`rounded-lg overflow-hidden border-2 ${mainImage === img ? 'border-brand-600' : 'border-transparent'}`}>
               <img src={img} alt="" className="w-full h-24 object-cover"/>
             </button>
           ))}
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <span className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</span>
        <h1 className="text-4xl font-bold font-serif text-gray-900 dark:text-white mt-2 mb-4">{product.name}</h1>
        <p className="text-2xl font-semibold text-brand-600 mb-6">${product.price.toFixed(2)}</p>
        <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">{product.description}</p>
        
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Size</h3>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${selectedSize === size ? 'border-brand-600 bg-brand-50 text-brand-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Color</h3>
          <div className="flex flex-wrap gap-2">
            {product.colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${selectedColor === color ? 'border-brand-600 bg-brand-50 text-brand-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
            <Button 
              size="lg" 
              onClick={() => {
                addToCart(product, selectedSize, selectedColor);
                alert('Added to cart!');
              }}
              className="flex-1"
            >
              Add to Cart
            </Button>
            <Button
                size="lg"
                variant="outline"
                onClick={() => toggleWishlist(product.id)}
                className="flex items-center justify-center px-4"
            >
                <Heart className={wishlist.includes(product.id) ? "fill-red-500 text-red-500" : ""} />
            </Button>
        </div>
      </div>
    </div>
  );
};

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, cartTotal } = useApp();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 font-sans">
        <h2 className="text-2xl font-bold mb-4 dark:text-white font-serif">Your cart is empty</h2>
        <Button onClick={() => navigate('/shop')}>Start Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in font-sans">
      <h1 className="text-3xl font-bold font-serif mb-8 dark:text-white">Shopping Cart</h1>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-6">
          {cart.map(item => (
            <div key={item.cartId} className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <img src={item.image} alt={item.name} className="w-24 h-32 object-cover rounded-md" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                   <div className="flex justify-between">
                     <h3 className="font-bold dark:text-white font-serif">{item.name}</h3>
                     <button onClick={() => removeFromCart(item.cartId)} className="text-gray-400 hover:text-red-500"><Trash2 size={18}/></button>
                   </div>
                   <p className="text-sm text-gray-500">Size: {item.selectedSize} | Color: {item.selectedColor}</p>
                   <p className="text-brand-600 font-medium mt-1">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)} className="p-1 rounded bg-gray-100 dark:bg-gray-700"><Minus size={14}/></button>
                  <span className="text-sm font-medium w-4 text-center dark:text-white">{item.quantity}</span>
                  <button onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)} className="p-1 rounded bg-gray-100 dark:bg-gray-700"><Plus size={14}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full lg:w-96 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm h-fit">
          <h3 className="text-lg font-bold mb-4 dark:text-white font-serif">Order Summary</h3>
          <div className="space-y-3 text-sm border-b border-gray-100 dark:border-gray-700 pb-4 mb-4">
            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-300">
              <span>Shipping</span>
              <span>Free</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-lg mb-6 dark:text-white">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <Button onClick={() => navigate('/checkout')} className="w-full">Proceed to Checkout</Button>
        </div>
      </div>
    </div>
  );
};

export const Checkout: React.FC = () => {
  const { cart, cartTotal, placeOrder, user } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const handlePlaceOrder = (e: React.FormEvent) => {
     e.preventDefault();
     const newOrder = {
       id: Date.now().toString(),
       userId: user ? user.id : 'guest',
       items: cart,
       total: cartTotal,
       status: 'processing',
       date: new Date().toISOString(),
       shippingAddress: { street: '123 Fake St', city: 'Demo City', zip: '12345', country: 'US' } // mocked
     } as any;
     placeOrder(newOrder);
     setStep(3); // Success
  };

  if (cart.length === 0 && step !== 3) {
      navigate('/shop');
      return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-fade-in font-sans">
      {step === 1 && (
         <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
           <h2 className="text-2xl font-bold mb-6 dark:text-white font-serif">Shipping & Payment</h2>
           <form onSubmit={handlePlaceOrder} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <Input label="First Name" required />
                 <Input label="Last Name" required />
              </div>
              <Input label="Address" required />
              <div className="grid grid-cols-2 gap-4">
                 <Input label="City" required />
                 <Input label="Zip Code" required />
              </div>
              
              <div className="mt-8 border-t pt-6 dark:border-gray-700">
                 <h3 className="font-bold mb-4 dark:text-white font-serif">Payment (Mock)</h3>
                 <div className="p-4 border border-brand-500 bg-brand-50 text-brand-700 rounded-lg text-sm mb-4">
                    This is a demo. No payment processing will occur.
                 </div>
                 <Input label="Card Number" placeholder="0000 0000 0000 0000" />
                 <div className="grid grid-cols-2 gap-4">
                    <Input label="Expiry" placeholder="MM/YY" />
                    <Input label="CVC" placeholder="123" />
                 </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                 <span className="font-bold text-xl dark:text-white">Total: ${cartTotal.toFixed(2)}</span>
                 <Button type="submit" size="lg">Pay Now</Button>
              </div>
           </form>
         </div>
      )}

      {step === 3 && (
        <div className="text-center py-16">
           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
           </div>
           <h2 className="text-3xl font-bold mb-4 dark:text-white font-serif">Order Confirmed!</h2>
           <p className="text-gray-500 mb-8">Thank you for shopping with WorldClass. Your order is on its way.</p>
           <Button onClick={() => navigate('/shop')}>Continue Shopping</Button>
        </div>
      )}
    </div>
  );
};

export const Wishlist: React.FC = () => {
    const { products, wishlist, toggleWishlist } = useApp();
    const wishlistProducts = products.filter(p => wishlist.includes(p.id));

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in font-sans">
            <h1 className="text-3xl font-bold font-serif mb-2 dark:text-white">My Wishlist</h1>
            <p className="text-gray-500 mb-8">{wishlist.length} Items</p>

            {wishlist.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                    <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h2>
                    <p className="text-gray-500 mb-6">Save items you love to revisit later.</p>
                    <Link to="/shop">
                        <Button>Explore Products</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {wishlistProducts.map(product => (
                        <div key={product.id} className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all relative">
                           <Link to={`/product/${product.id}`}>
                            <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                           </Link>
                            
                            <button 
                                onClick={() => toggleWishlist(product.id)}
                                className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white text-red-500 transition-colors shadow-sm"
                            >
                                <Heart size={18} className="fill-current" />
                            </button>

                            <div className="p-4">
                                <Link to={`/product/${product.id}`}>
                                    <h3 className="font-medium text-gray-900 dark:text-white font-serif hover:text-brand-600">{product.name}</h3>
                                </Link>
                                <p className="text-brand-600 font-semibold mt-1">${product.price.toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export const MyAccount: React.FC = () => {
  const { user, orders, wishlist, products, toggleWishlist, logout } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'profile'>('orders');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const userOrders = orders.filter(o => o.userId === user.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in font-sans min-h-[80vh]">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="lg:col-span-1">
           <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6">
              <div className="flex items-center space-x-4 mb-6">
                 <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full border-2 border-brand-100" />
                 <div className="overflow-hidden">
                    <h2 className="font-bold text-lg dark:text-white truncate">{user.name}</h2>
                    <p className="text-sm text-gray-500 truncate">{user.email}</p>
                 </div>
              </div>
              <nav className="space-y-2">
                 <button 
                   onClick={() => setActiveTab('orders')}
                   className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-brand-50 text-brand-700 dark:bg-gray-700 dark:text-white' : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-750'}`}
                 >
                    <Package size={18} />
                    <span>My Orders</span>
                 </button>
                 <button 
                   onClick={() => setActiveTab('wishlist')}
                   className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'wishlist' ? 'bg-brand-50 text-brand-700 dark:bg-gray-700 dark:text-white' : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-750'}`}
                 >
                    <Heart size={18} />
                    <span>Wishlist</span>
                 </button>
                 <button 
                   onClick={() => setActiveTab('profile')}
                   className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-brand-50 text-brand-700 dark:bg-gray-700 dark:text-white' : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-750'}`}
                 >
                    <User size={18} />
                    <span>Profile Settings</span>
                 </button>
                 <button 
                   onClick={logout}
                   className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors mt-4"
                 >
                    <LogOut size={18} />
                    <span>Sign Out</span>
                 </button>
              </nav>
           </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
           
           {/* Orders Tab */}
           {activeTab === 'orders' && (
             <div className="space-y-6">
                <h2 className="text-2xl font-bold font-serif dark:text-white mb-4">Order History</h2>
                {userOrders.length === 0 ? (
                   <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                      <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">No orders yet</h3>
                      <p className="text-gray-500 mb-6">Looks like you haven't bought anything yet.</p>
                      <Link to="/shop"><Button>Start Shopping</Button></Link>
                   </div>
                ) : (
                   userOrders.map(order => (
                     <div key={order.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
                        <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-750 flex flex-wrap justify-between items-center gap-4">
                           <div className="flex gap-6">
                              <div>
                                 <span className="block text-xs text-gray-500 uppercase">Order Placed</span>
                                 <span className="text-sm font-medium dark:text-white">{new Date(order.date).toLocaleDateString()}</span>
                              </div>
                              <div>
                                 <span className="block text-xs text-gray-500 uppercase">Total</span>
                                 <span className="text-sm font-medium dark:text-white">${order.total.toFixed(2)}</span>
                              </div>
                              <div>
                                 <span className="block text-xs text-gray-500 uppercase">Order #</span>
                                 <span className="text-sm font-medium dark:text-white">{order.id.slice(-8)}</span>
                              </div>
                           </div>
                           <Badge color={order.status === 'delivered' ? 'green' : 'blue'}>{order.status}</Badge>
                        </div>
                        <div className="p-4">
                           {order.items.map(item => (
                              <div key={item.cartId} className="flex items-center gap-4 py-2">
                                 <img src={item.image} alt={item.name} className="w-16 h-20 object-cover rounded-md" />
                                 <div className="flex-1">
                                    <h4 className="font-medium dark:text-white text-sm">{item.name}</h4>
                                    <p className="text-xs text-gray-500">Qty: {item.quantity} | Size: {item.selectedSize}</p>
                                 </div>
                                 <div className="text-sm font-medium dark:text-white">${item.price.toFixed(2)}</div>
                              </div>
                           ))}
                        </div>
                     </div>
                   ))
                )}
             </div>
           )}

           {/* Wishlist Tab */}
           {activeTab === 'wishlist' && (
              <div>
                 <h2 className="text-2xl font-bold font-serif dark:text-white mb-6">My Wishlist</h2>
                 {wishlistProducts.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                       <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                       <h3 className="text-lg font-medium text-gray-900 dark:text-white">Your wishlist is empty</h3>
                       <Link to="/shop" className="mt-4 inline-block"><Button>Explore Products</Button></Link>
                    </div>
                 ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                       {wishlistProducts.map(product => (
                          <div key={product.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden group relative border border-gray-100 dark:border-gray-700">
                             <Link to={`/product/${product.id}`}>
                                <div className="aspect-[3/4] relative overflow-hidden">
                                   <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                             </Link>
                             <button onClick={() => toggleWishlist(product.id)} className="absolute top-2 right-2 p-2 bg-white/90 rounded-full text-red-500 hover:bg-white transition-colors">
                                <Heart size={18} className="fill-current"/>
                             </button>
                             <div className="p-4">
                                <h3 className="font-medium dark:text-white truncate">{product.name}</h3>
                                <p className="text-brand-600 font-bold mt-1">${product.price.toFixed(2)}</p>
                                <Link to={`/product/${product.id}`} className="block mt-3">
                                   <Button size="sm" variant="outline" className="w-full">View Details</Button>
                                </Link>
                             </div>
                          </div>
                       ))}
                    </div>
                 )}
              </div>
           )}

           {/* Profile Tab */}
           {activeTab === 'profile' && (
              <div className="max-w-xl">
                 <h2 className="text-2xl font-bold font-serif dark:text-white mb-6">Profile Settings</h2>
                 <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <Input label="Full Name" defaultValue={user.name} disabled className="bg-gray-50" />
                       <Input label="Email Address" defaultValue={user.email} disabled className="bg-gray-50" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
                       <div className="px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-300 border border-gray-200 dark:border-gray-600 capitalize">
                          {user.role}
                       </div>
                    </div>
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                       <Button disabled variant="secondary">Save Changes (Disabled in Demo)</Button>
                    </div>
                 </div>
              </div>
           )}

        </div>
      </div>
    </div>
  );
};