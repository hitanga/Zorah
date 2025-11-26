import React, { useState, useEffect } from 'react';
import { useApp } from '../context';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, Clock, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Button, Input } from '../components/UI';

export const Home: React.FC = () => {
  const { products, toggleWishlist, wishlist } = useApp();
  const featured = products.filter(p => p.featured).slice(0, 8); // Increased to 8 items
  
  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "https://picsum.photos/id/447/1920/1080",
      title: "Style for the Next Generation",
      subtitle: "Discover a world of premium fashion designed for confidence, comfort, and play."
    },
    {
      id: 2,
      image: "https://picsum.photos/id/435/1920/1080",
      title: "Summer Collection",
      subtitle: "Bright colors and breezy fabrics perfect for the sunny season."
    },
    {
      id: 3,
      image: "https://picsum.photos/id/342/1920/1080",
      title: "Playful & Durable",
      subtitle: "Clothes made to last through every adventure."
    }
  ];

  // Auto-play Carousel (Right to Left)
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="animate-fade-in font-sans">
      {/* Hero Carousel */}
      <section className="relative h-[80vh] bg-gray-900 overflow-hidden group">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
              <div 
                className={`max-w-4xl mx-auto transition-all duration-1000 ease-out transform ${
                  index === currentSlide 
                    ? 'translate-y-0 opacity-100' 
                    : '-translate-y-24 opacity-0'
                }`}
              >
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif tracking-tight drop-shadow-md">
                  {slide.title}
                </h1>
                <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-sm">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link to="/shop">
                     <Button size="lg" className="w-full sm:w-auto">Shop Collection</Button>
                  </Link>
                  <Link to="/about">
                     <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-gray-900 w-full sm:w-auto">Our Story</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Carousel Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/30 p-2 rounded-full backdrop-blur-sm text-white transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft size={32} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/30 p-2 rounded-full backdrop-blur-sm text-white transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronRight size={32} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === idx ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
           <div className="p-6">
              <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                <Truck size={24}/>
              </div>
              <h3 className="font-bold text-lg mb-2 dark:text-white font-serif">Fast Worldwide Shipping</h3>
              <p className="text-gray-500">Free shipping on orders over $100</p>
           </div>
           <div className="p-6">
              <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                <Shield size={24}/>
              </div>
              <h3 className="font-bold text-lg mb-2 dark:text-white font-serif">Premium Quality</h3>
              <p className="text-gray-500">Hand-picked fabrics for comfort</p>
           </div>
           <div className="p-6">
              <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                <Clock size={24}/>
              </div>
              <h3 className="font-bold text-lg mb-2 dark:text-white font-serif">24/7 Support</h3>
              <p className="text-gray-500">We are here to help anytime</p>
           </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold font-serif dark:text-white">Featured Collection</h2>
              <p className="text-gray-500 mt-2">Curated styles just for you</p>
            </div>
            <Link to="/shop" className="text-brand-600 hover:text-brand-700 font-medium flex items-center">
              View All <ArrowRight className="ml-2 w-4 h-4"/>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map(product => (
              <div key={product.id} className="group relative bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                 <Link to={`/product/${product.id}`}>
                  <div className="aspect-[3/4] overflow-hidden bg-gray-200 relative">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.bestseller && (
                      <span className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded">
                        BEST SELLER
                      </span>
                    )}
                  </div>
                 </Link>
                  
                  {/* Wishlist Button */}
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(product.id);
                    }}
                    className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white text-gray-600 transition-colors shadow-sm"
                  >
                    <Heart size={18} className={wishlist.includes(product.id) ? "fill-red-500 text-red-500" : ""} />
                  </button>

                  <div className="p-4">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-brand-600 font-serif">{product.name}</h3>
                    </Link>
                    <p className="text-gray-500 text-sm mt-1">${product.price.toFixed(2)}</p>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Star className="w-8 h-8 text-yellow-400 mx-auto mb-6 fill-current" />
          <h2 className="text-3xl font-bold font-serif mb-8 dark:text-white">"WorldClass is my go-to for my daughter's wardrobe. The quality is unmatched and she loves the styles!"</h2>
          <p className="font-bold text-gray-900 dark:text-white">- Sarah Jenkins, Verified Buyer</p>
        </div>
      </section>
    </div>
  );
};

export const About: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in font-sans">
    <div className="text-center mb-16">
       <h1 className="text-4xl font-serif font-bold dark:text-white mb-4">Our Story</h1>
       <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Building confidence through fashion since 2024.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
       <img src="https://picsum.photos/id/442/800/800" alt="Team" className="rounded-2xl shadow-xl" />
       <div>
          <h2 className="text-2xl font-bold dark:text-white mb-6 font-serif">Mission & Vision</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            At WorldClass, we believe that clothing is more than just fabric—it's a form of expression. 
            Our mission is to empower young girls to feel confident, comfortable, and creative in what they wear.
          </p>
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            Founded by a team of fashion enthusiasts and parents, we understand the need for durable yet 
            stylish clothing that keeps up with active lifestyles without compromising on elegance.
          </p>
          <div className="grid grid-cols-2 gap-6 mt-8">
             <div>
                <h3 className="font-bold text-lg dark:text-white font-serif">Design</h3>
                <p className="text-sm text-gray-500">Modern aesthetic meets childhood whimsy.</p>
             </div>
             <div>
                <h3 className="font-bold text-lg dark:text-white font-serif">Sustainability</h3>
                <p className="text-sm text-gray-500">Eco-friendly materials and ethical production.</p>
             </div>
          </div>
       </div>
    </div>
  </div>
);

export const BlogList: React.FC = () => {
  const { blogs } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredBlogs = blogs.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in font-sans">
       <div className="flex flex-col md:flex-row justify-between items-center mb-12">
         <div>
            <h1 className="text-4xl font-serif font-bold dark:text-white">The Journal</h1>
            <p className="text-gray-500 mt-2">Trends, tips, and stories.</p>
         </div>
         <div className="mt-4 md:mt-0 w-full md:w-64">
            <Input placeholder="Search articles..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
         </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map(blog => (
             <article key={blog.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col h-full">
                <Link to={`/blog/${blog.id}`} className="block overflow-hidden h-48">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                   <div className="flex items-center text-xs text-brand-600 font-semibold mb-2">
                      {blog.tags.join(' • ')}
                   </div>
                   <Link to={`/blog/${blog.id}`}>
                       <h2 className="text-xl font-bold dark:text-white mb-2 font-serif hover:text-brand-600 transition-colors">{blog.title}</h2>
                   </Link>
                   <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">{blog.excerpt}</p>
                   <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                      <span>{blog.author}</span>
                      <span>{new Date(blog.date).toLocaleDateString()}</span>
                   </div>
                   <Link to={`/blog/${blog.id}`} className="block">
                      <Button variant="outline" className="w-full">Read Article</Button>
                   </Link>
                </div>
             </article>
          ))}
       </div>
       {filteredBlogs.length === 0 && <p className="text-center text-gray-500 mt-12">No articles found.</p>}
    </div>
  );
};

export const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { blogs } = useApp();
  const blog = blogs.find(b => b.id === id);

  if (!blog) return <div className="p-12 text-center text-gray-500">Blog post not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 animate-fade-in font-sans">
      <Link to="/blog" className="inline-flex items-center text-brand-600 hover:text-brand-700 mb-6 font-medium transition-colors">
        <ArrowRight className="rotate-180 mr-2 w-4 h-4" /> Back to Journal
      </Link>
      <h1 className="text-4xl md:text-5xl font-bold font-serif dark:text-white mb-6 leading-tight">{blog.title}</h1>
      
      <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-gray-500 border-b border-gray-100 dark:border-gray-800 pb-8">
         <span className="font-medium text-gray-900 dark:text-gray-300">{blog.author}</span>
         <span>•</span>
         <span>{new Date(blog.date).toLocaleDateString()}</span>
         <span>•</span>
         <span className="text-brand-600">{blog.tags.join(', ')}</span>
      </div>

      <img src={blog.image} alt={blog.title} className="w-full h-[400px] object-cover rounded-2xl shadow-lg mb-12" />

      <div className="prose prose-lg dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
        <p className="mb-6 font-medium text-xl text-gray-800 dark:text-gray-200">{blog.excerpt}</p>
        
        {blog.content && blog.content.length > 50 ? (
           blog.content.split('\n').map((paragraph, idx) => (
               <p key={idx} className="mb-4">{paragraph}</p>
           ))
        ) : (
            <>
                <p className="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <p className="mb-4">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                <h3 className="text-2xl font-bold dark:text-white mt-8 mb-4 font-serif">The Perfect Fit</h3>
                <p className="mb-4">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                <ul className="list-disc pl-5 mb-6 space-y-2">
                    <li>Premium organic cotton materials</li>
                    <li>Designed for active movement</li>
                    <li>Sustainable production methods</li>
                </ul>
                <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
            </>
        )}
      </div>
    </div>
  );
};

export const Contact: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in font-sans">
    <h1 className="text-4xl font-serif font-bold text-center dark:text-white mb-12">Get in Touch</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      <div>
         <h2 className="text-2xl font-bold dark:text-white mb-6 font-serif">Send us a message</h2>
         <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
           <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" placeholder="Jane" required />
              <Input label="Last Name" placeholder="Doe" required />
           </div>
           <Input label="Email" type="email" placeholder="jane@example.com" required />
           <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white" rows={4} required></textarea>
           </div>
           <Button type="submit" className="w-full">Send Message</Button>
         </form>
      </div>
      <div>
         <h2 className="text-2xl font-bold dark:text-white mb-6 font-serif">Contact Info</h2>
         <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p><strong>Email:</strong> hello@worldclass.com</p>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Address:</strong> 123 Fashion Ave, New York, NY 10001</p>
         </div>
         <div className="mt-8 bg-gray-200 h-64 w-full rounded-lg flex items-center justify-center text-gray-500">
            Map Placeholder
         </div>
      </div>
    </div>
  </div>
);

export const Login: React.FC = () => {
  const { login, authError } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 animate-fade-in font-sans">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-8 font-serif dark:text-white">Welcome Back</h2>
        
        {authError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Email Address" 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
          <Input 
            label="Password" 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
          <Button type="submit" className="w-full" size="lg" isLoading={loading}>Sign In</Button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Don't have an account? <Link to="/register" className="text-brand-600 font-bold hover:underline">Register here</Link></p>
          <div className="mt-4 pt-4 border-t dark:border-gray-700">
            <p>Demo Admin: <strong>admin@worldclass.com</strong> / password123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Register: React.FC = () => {
  const { register, authError } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await register(name, email, password);
    setLoading(false);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 animate-fade-in font-sans">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-8 font-serif dark:text-white">Create Account</h2>
        
        {authError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Full Name" 
            type="text" 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required 
          />
          <Input 
            label="Email Address" 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
          <Input 
            label="Password" 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            minLength={6}
          />
          <Button type="submit" className="w-full" size="lg" isLoading={loading}>Register</Button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Already have an account? <Link to="/login" className="text-brand-600 font-bold hover:underline">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
};