
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Settings, 
  LayoutDashboard, 
  Package, 
  X, 
  ChevronRight,
  Plus,
  Trash2,
  CheckCircle,
  ArrowLeft,
  User,
  Phone,
  MapPin,
  TrendingUp,
  CreditCard,
  MessageCircle,
  LogIn,
  LogOut,
  Image as ImageIcon,
  Type,
  Layout,
  Star,
  ShieldCheck,
  Leaf,
  ExternalLink
} from 'lucide-react';
import { Product, CartItem, StoreSettings, Order } from './types';
import { INITIAL_PRODUCTS, FALLBACK_IMAGE } from './constants';

// --- Auth Guard & Login ---

const AdminLogin: React.FC<{ onLogin: (pass: string) => boolean }> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin(password)) {
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4 text-stone-900">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 space-y-8 border border-stone-100">
        <div className="text-center space-y-3">
          <div className="w-20 h-20 bg-emerald-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-2xl shadow-emerald-200 rotate-3 transition-transform hover:rotate-0 cursor-pointer">
            <LogIn size={40} />
          </div>
          <h2 className="text-3xl font-black text-stone-800 pt-2">অ্যাডমিন প্যানেল</h2>
          <p className="text-stone-400 text-sm font-medium tracking-wide">নিরাপদ লগইন নিশ্চিত করুন</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="পাসওয়ার্ড লিখুন"
              className={`w-full px-6 py-5 bg-stone-50 border-2 ${error ? 'border-red-500' : 'border-stone-100 group-hover:border-emerald-200'} rounded-[1.5rem] focus:border-emerald-500 focus:bg-white outline-none transition-all text-center font-bold tracking-[1em] text-lg`}
            />
            {error && <p className="text-red-500 text-xs mt-2 text-center font-bold animate-bounce">পাসওয়ার্ডটি সঠিক নয়!</p>}
          </div>
          <button className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95">
            প্রবেশ করুন
          </button>
        </form>
        <Link to="/" className="block text-center text-stone-400 text-sm font-bold hover:text-emerald-600 transition-colors uppercase tracking-widest">
          হোম পেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
};

// --- View Components ---

const ProductRow: React.FC<{ p: Product, onDelete: (id: string) => void }> = ({ p, onDelete }) => {
  const [imgSrc, setImgSrc] = useState(p.image);
  return (
    <tr className="hover:bg-emerald-50/30 transition-colors group border-b border-stone-50 last:border-0">
      <td className="px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border border-stone-100 shadow-sm group-hover:rotate-2 transition-transform">
            <img 
              src={imgSrc} 
              onError={() => setImgSrc(FALLBACK_IMAGE)}
              className="w-full h-full object-cover" 
              alt={p.name}
            />
          </div>
          <div className="max-w-[250px]">
            <div className="font-bold text-stone-800 text-sm leading-tight">{p.name}</div>
            <div className="text-[10px] text-stone-400 font-medium truncate uppercase tracking-wider">{p.id}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-5">
        <span className="px-3 py-1 bg-stone-100 text-stone-600 text-[10px] font-black rounded-full uppercase tracking-tighter">{p.category}</span>
      </td>
      <td className="px-6 py-5">
        <div className="font-black text-emerald-700 text-sm">৳{p.price}</div>
      </td>
      <td className="px-6 py-5 text-right">
        <button 
          onClick={() => onDelete(p.id)}
          className="p-3 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all active:scale-90"
          title="মুছে ফেলুন"
        >
          <Trash2 size={20} />
        </button>
      </td>
    </tr>
  );
};

const ProductCard: React.FC<{ 
  product: Product, 
  onAdd: (p: Product) => void,
  onOrder: (p: Product) => void 
}> = ({ product, onAdd, onOrder }) => {
  const [imgSrc, setImgSrc] = useState(product.image);

  return (
    <div className="group bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 ease-out">
      <div className="relative aspect-square overflow-hidden m-3 rounded-[2rem]">
        <img 
          src={imgSrc} 
          alt={product.name} 
          onError={() => setImgSrc(FALLBACK_IMAGE)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/80 backdrop-blur-md shadow-lg text-[10px] font-black text-emerald-800 rounded-full uppercase tracking-widest">
            {product.category}
          </span>
        </div>
        <button 
          onClick={() => onAdd(product)}
          className="absolute bottom-4 right-4 p-3 bg-white text-emerald-600 rounded-2xl shadow-lg hover:bg-emerald-600 hover:text-white transition-all transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="p-8 pt-4 space-y-4 text-center">
        <div className="space-y-1">
          <h3 className="text-xl font-black text-stone-800 line-clamp-1">{product.name}</h3>
          <p className="text-sm text-stone-400 font-medium line-clamp-1">{product.description}</p>
        </div>
        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl font-black text-emerald-700 tracking-tighter">৳{product.price}</span>
        </div>
        <button 
          onClick={() => onOrder(product)}
          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 active:scale-95"
        >
          অর্ডার করুন
        </button>
      </div>
    </div>
  );
};

// --- Navbar & Layout ---

const Navbar: React.FC<{ cartCount: number, toggleCart: () => void, storeName: string }> = ({ cartCount, toggleCart, storeName }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/70 backdrop-blur-xl border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-100 group-hover:rotate-12 transition-transform">
            <Leaf size={28} />
          </div>
          <span className="text-2xl font-black text-stone-900 tracking-tighter uppercase">{storeName}</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link 
            to={isAdmin ? "/" : "/admin"} 
            className="flex items-center gap-2 px-4 py-2 bg-stone-50 text-stone-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-2xl transition-all font-bold text-sm"
          >
            {isAdmin ? <ExternalLink size={18} /> : <Settings size={18} />}
            <span className="hidden sm:inline">{isAdmin ? 'শপ দেখুন' : 'অ্যাডমিন'}</span>
          </Link>
          
          <button 
            onClick={toggleCart}
            className="group relative p-3 bg-emerald-600 text-white rounded-2xl shadow-xl shadow-emerald-100 hover:scale-105 active:scale-95 transition-all"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-[10px] w-6 h-6 flex items-center justify-center rounded-full border-2 border-white font-black animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

const AdminLayout: React.FC<{ children: React.ReactNode, onLogout: () => void, storeName: string }> = ({ children, onLogout, storeName }) => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-stone-50 pt-20 text-stone-900">
      <aside className="w-full md:w-72 bg-white border-r border-stone-100 p-6 space-y-6 hidden md:flex flex-col">
        <div className="space-y-1">
          <div className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] px-4 pb-4">ড্যাশবোর্ড মেনু</div>
          <div className="space-y-2">
            {[
              { to: '/admin', icon: <LayoutDashboard size={20} />, label: 'ওভারভিউ' },
              { to: '/admin/products', icon: <Package size={20} />, label: 'পণ্য তালিকা' },
              { to: '/admin/orders', icon: <ShoppingBag size={20} />, label: 'অর্ডারসমূহ' },
              { to: '/admin/settings', icon: <Settings size={20} />, label: 'সেটিংস' },
            ].map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                className="flex items-center gap-4 px-4 py-4 text-stone-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-2xl transition-all font-bold"
              >
                {link.icon} {link.label}
              </Link>
            ))}
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center gap-4 px-4 py-4 text-red-500 hover:bg-red-50 rounded-2xl transition-all font-black mt-auto"
        >
          <LogOut size={20} /> লগআউট
        </button>
      </aside>
      <main className="flex-1 p-6 md:p-12 overflow-y-auto pb-32 md:pb-12">
        {children}
      </main>
      <div className="md:hidden fixed bottom-6 left-6 right-6 bg-white/80 backdrop-blur-xl border border-stone-100 shadow-2xl rounded-[2.5rem] flex justify-around p-4 z-40">
        <Link to="/admin" className="p-3 text-stone-400 hover:text-emerald-600"><LayoutDashboard size={24} /></Link>
        <Link to="/admin/products" className="p-3 text-stone-400 hover:text-emerald-600"><Package size={24} /></Link>
        <Link to="/admin/orders" className="p-3 text-stone-400 hover:text-emerald-600"><ShoppingBag size={24} /></Link>
        <Link to="/admin/settings" className="p-3 text-stone-400 hover:text-emerald-600"><Settings size={24} /></Link>
        <button onClick={onLogout} className="p-3 text-red-400"><LogOut size={24} /></button>
      </div>
    </div>
  );
};

// --- App Root ---

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('aranya_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('aranya_orders');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isAdminAuth, setIsAdminAuth] = useState(() => localStorage.getItem('aranya_admin_auth') === 'true');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('aranya_settings');
    return saved ? JSON.parse(saved) : {
      storeName: 'অরণ্য',
      contactNumber: '01XXXXXXXXX',
      address: 'ঢাকা, বাংলাদেশ',
      footerDescription: 'অরণ্য আপনার দৈনন্দিন জীবনের প্রাকৃতিক সমাধান। আমরা সুস্থ এবং সজীব জীবনধারাকে প্রাধান্য দেই।',
      currency: '৳'
    };
  });

  useEffect(() => {
    localStorage.setItem('aranya_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('aranya_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('aranya_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('aranya_admin_auth', String(isAdminAuth));
  }, [isAdminAuth]);

  const addToCart = (product: Product, openCheckout = false) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    if (openCheckout) setIsCheckingOut(true);
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(item => item.id !== id));

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      items: [...cart],
      total: cartTotal,
      customerName: formData.get('name') as string,
      customerPhone: formData.get('phone') as string,
      customerAddress: formData.get('address') as string,
      status: 'pending',
      date: new Date().toISOString()
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    setIsCheckingOut(false);
    setIsCartOpen(false);
    alert(`অর্ডার সফল হয়েছে! আইডি: #${newOrder.id}`);
  };

  const deleteProduct = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে এই পণ্যটি মুছে ফেলতে চান?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const updateOrderStatus = (id: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'completed' } : o));
  };

  return (
    <Router>
      <div className="min-h-screen text-stone-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Navbar 
          cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
          toggleCart={() => setIsCartOpen(true)} 
          storeName={settings.storeName} 
        />

        <Routes>
          <Route path="/" element={
            <>
              {/* Premium Hero Section */}
              <section className="pt-40 pb-24 px-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 -skew-x-12 -z-10 translate-x-32" />
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-16">
                  <div className="space-y-8 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-xs font-black uppercase tracking-widest">
                      <Star size={14} /> ১০০% অর্গানিক সমাধান
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-stone-900 leading-[1.1]">
                      প্রকৃতির উপহারে <br />
                      <span className="text-emerald-600">খুঁজে নিন সৌন্দর্য</span>
                    </h1>
                    <p className="text-xl text-stone-500 max-w-lg leading-relaxed font-medium">
                      আমরা সরাসরি প্রকৃতি থেকে সংগৃহীত বিশুদ্ধ উপাদানে তৈরি করি আধুনিক প্রসাধনী, যা আপনার ত্বকের গভীর থেকে যত্ন নেয়।
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a href="#products" className="px-10 py-5 bg-stone-900 text-white rounded-2xl font-black text-lg shadow-2xl hover:bg-emerald-600 transition-all flex items-center justify-center gap-2">
                        কেনাকাটা শুরু করুন <ChevronRight size={20} />
                      </a>
                      <div className="flex items-center justify-center gap-4 px-6">
                        <div className="flex -space-x-3">
                          {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-stone-200" />)}
                        </div>
                        <div className="text-left">
                          <div className="text-sm font-black text-stone-800">৫০০০+ খুশি কাস্টমার</div>
                          <div className="flex text-amber-400"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block relative">
                    <div className="aspect-square bg-emerald-600 rounded-[4rem] rotate-6 absolute inset-0 -z-10 opacity-10 animate-pulse" />
                    <img 
                      src="https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&w=1000&q=80" 
                      className="w-full aspect-square object-cover rounded-[3.5rem] shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-700"
                      alt="Hero Natural"
                    />
                  </div>
                </div>
              </section>

              {/* Products Section */}
              <section id="products" className="py-24 max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-16">
                  <div className="space-y-4 max-w-xl text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-black text-stone-900">সেরা কালেকশন</h2>
                    <p className="text-stone-400 font-bold text-lg">আমাদের প্রতিটি পণ্য প্রাকৃতিক বিশুদ্ধতার গ্যারান্টি দেয়।</p>
                  </div>
                  <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                    {['সব', 'Skin Care', 'Hair Care', 'Body Care', 'Health'].map(cat => (
                      <button key={cat} className={`px-6 py-3 rounded-2xl whitespace-nowrap text-sm font-black transition-all ${cat === 'সব' ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-100' : 'bg-white border border-stone-100 text-stone-500 hover:border-emerald-300'}`}>
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                  {products.map(p => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      onAdd={(p) => addToCart(p)} 
                      onOrder={(p) => addToCart(p, true)}
                    />
                  ))}
                </div>
              </section>

              {/* Trust Section */}
              <section className="bg-emerald-950 py-24 text-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16 text-center relative z-10">
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-emerald-800/50 rounded-3xl flex items-center justify-center mx-auto text-emerald-400"><ShieldCheck size={40} /></div>
                    <h3 className="text-2xl font-black">নিরাপদ ডেলিভারি</h3>
                    <p className="text-emerald-100/60 font-medium">আমরা সরাসরি আপনার দরজায় পৌঁছে দিই সর্বোচ্চ নিরাপত্তার সাথে।</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-emerald-800/50 rounded-3xl flex items-center justify-center mx-auto text-emerald-400"><Leaf size={40} /></div>
                    <h3 className="text-2xl font-black">১০০% ভেষজ</h3>
                    <p className="text-emerald-100/60 font-medium">আমাদের কোনো পণ্যে ক্ষতিকর রাসায়নিক উপাদান ব্যবহার করা হয় না।</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-emerald-800/50 rounded-3xl flex items-center justify-center mx-auto text-emerald-400"><MessageCircle size={40} /></div>
                    <h3 className="text-2xl font-black">২৪/৭ সাপোর্ট</h3>
                    <p className="text-emerald-100/60 font-medium">যে কোনো প্রয়োজনে আমাদের সাথে যোগাযোগ করুন সরাসরি হোয়াটসঅ্যাপে।</p>
                  </div>
                </div>
              </section>

              {/* Footer */}
              <footer className="bg-stone-50 py-24 px-6 border-t border-stone-100">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white"><Leaf size={24} /></div>
                      <span className="text-2xl font-black tracking-tighter uppercase">{settings.storeName}</span>
                    </div>
                    <p className="text-stone-400 font-medium leading-relaxed">{settings.footerDescription}</p>
                  </div>
                  <div>
                    <h4 className="text-stone-900 font-black mb-6 uppercase tracking-widest text-sm">কোম্পানি</h4>
                    <ul className="space-y-4 text-stone-500 font-bold">
                      <li><a href="#" className="hover:text-emerald-600 transition-colors">আমাদের গল্প</a></li>
                      <li><a href="#products" className="hover:text-emerald-600 transition-colors">প্রোডাক্টস</a></li>
                      <li><a href="#" className="hover:text-emerald-600 transition-colors">ক্যারিয়ার</a></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-stone-900 font-black mb-6 uppercase tracking-widest text-sm">যোগাযোগ</h4>
                    <ul className="space-y-4 text-stone-500 font-bold">
                      <li className="flex items-center gap-3"><Phone size={18} className="text-emerald-600"/> {settings.contactNumber}</li>
                      <li className="flex items-center gap-3"><MapPin size={18} className="text-emerald-600"/> {settings.address}</li>
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-stone-900 font-black mb-6 uppercase tracking-widest text-sm">সাবস্ক্রাইব</h4>
                    <div className="flex gap-2 p-2 bg-white rounded-2xl shadow-lg">
                      <input type="email" placeholder="ইমেইল দিন" className="flex-1 bg-transparent px-4 outline-none text-sm font-bold" />
                      <button className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 transition-all"><ChevronRight size={20}/></button>
                    </div>
                  </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-stone-100 text-center">
                  <p className="text-stone-400 text-xs font-black uppercase tracking-[0.3em]">© ২০২৪ {settings.storeName} - মডার্ন ন্যাচারাল কেয়ার</p>
                </div>
              </footer>

              {/* Floating WhatsApp */}
              <a 
                href={`https://wa.me/${settings.contactNumber.replace(/[^0-9]/g, '')}`} 
                target="_blank" 
                rel="noreferrer"
                className="fixed bottom-10 right-10 z-[60] w-16 h-16 bg-green-500 text-white rounded-[1.5rem] shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-bounce"
              >
                <MessageCircle size={32} />
              </a>
            </>
          } />

          <Route path="/admin/login" element={<AdminLogin onLogin={(p) => p === '125800' ? (setIsAdminAuth(true), true) : false} />} />
          
          <Route path="/admin/*" element={
            isAdminAuth ? (
              <AdminLayout onLogout={() => setIsAdminAuth(false)} storeName={settings.storeName}>
                <Routes>
                  <Route index element={
                    <div className="space-y-12 animate-in fade-in duration-700">
                      <div className="flex items-center justify-between">
                        <h2 className="text-4xl font-black text-stone-900">ওভারভিউ</h2>
                        <div className="text-stone-400 font-bold text-sm bg-white px-4 py-2 rounded-xl border border-stone-100">{new Date().toLocaleDateString('bn-BD')}</div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                          { label: 'মোট পণ্য', value: products.length, icon: <Package />, color: 'bg-blue-50 text-blue-600' },
                          { label: 'মোট অর্ডার', value: orders.length, icon: <ShoppingBag />, color: 'bg-emerald-50 text-emerald-600' },
                          { label: 'মোট আয়', value: `৳${orders.reduce((s,o)=>s+o.total,0)}`, icon: <CreditCard />, color: 'bg-amber-50 text-amber-600' },
                        ].map((stat, i) => (
                          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm space-y-4 hover:shadow-xl transition-shadow">
                            <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-2`}>{stat.icon}</div>
                            <p className="text-stone-400 font-black uppercase text-xs tracking-widest">{stat.label}</p>
                            <h3 className="text-4xl font-black text-stone-900 tracking-tighter">{stat.value}</h3>
                          </div>
                        ))}
                      </div>

                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm space-y-6 overflow-hidden">
                          <h3 className="text-xl font-black px-2">সাম্প্রতিক অর্ডারসমূহ</h3>
                          <div className="space-y-4">
                            {orders.length > 0 ? orders.slice(0, 4).map(o => (
                              <div key={o.id} className="flex items-center justify-between p-4 bg-stone-50 rounded-[1.5rem] hover:bg-stone-100 transition-colors">
                                <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-[10px] text-stone-400 border border-stone-100">ID</div>
                                  <div>
                                    <div className="font-bold text-sm leading-tight">{o.customerName}</div>
                                    <div className="text-[10px] text-stone-400 uppercase font-black tracking-tighter">#{o.id}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-black text-emerald-700 text-sm">৳{o.total}</div>
                                  <div className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${o.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {o.status}
                                  </div>
                                </div>
                              </div>
                            )) : (
                              <p className="text-center text-stone-400 py-10 font-bold">এখনও কোনো অর্ডার নেই</p>
                            )}
                          </div>
                        </div>
                        <div className="bg-emerald-900 p-8 rounded-[2.5rem] text-white flex flex-col justify-between overflow-hidden relative group min-h-[300px]">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-3xl group-hover:scale-150 transition-transform duration-700" />
                          <div className="space-y-2">
                            <h3 className="text-2xl font-black">দ্রুত সেটিংস</h3>
                            <p className="text-emerald-100/60 font-medium">শপের সব তথ্য এবং কন্টাক্ট ডিটেইলস পরিবর্তন করুন এক ক্লিকে।</p>
                          </div>
                          <Link to="/admin/settings" className="w-full py-4 bg-white text-emerald-900 rounded-2xl font-black text-center hover:bg-emerald-50 transition-all shadow-2xl">সেটিংস দেখুন</Link>
                        </div>
                      </div>
                    </div>
                  } />
                  
                  <Route path="products" element={
                    <div className="space-y-8 animate-in fade-in duration-700">
                      <div className="flex justify-between items-center">
                        <h2 className="text-4xl font-black text-stone-900">পণ্যসমূহ</h2>
                        <button 
                          onClick={() => setIsAddModalOpen(true)}
                          className="flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all"
                        >
                          <Plus size={24} /> নতুন পণ্য
                        </button>
                      </div>
                      <div className="bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden shadow-sm">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead className="bg-stone-50 border-b border-stone-100">
                              <tr className="text-[10px] font-black uppercase text-stone-400 tracking-[0.2em]">
                                <th className="px-6 py-6">পণ্য</th>
                                <th className="px-6 py-6">ক্যাটাগরি</th>
                                <th className="px-6 py-6">মূল্য</th>
                                <th className="px-6 py-6 text-right">অ্যাকশন</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-50">
                              {products.map(p => (
                                <ProductRow key={p.id} p={p} onDelete={deleteProduct} />
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      {isAddModalOpen && (
                        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
                          <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-md" onClick={() => setIsAddModalOpen(false)} />
                          <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-10 space-y-8 animate-in zoom-in duration-300">
                            <h3 className="text-3xl font-black">নতুন পণ্য যোগ করুন</h3>
                            <form className="grid grid-cols-2 gap-6" onSubmit={(e) => {
                              e.preventDefault();
                              const f = new FormData(e.currentTarget);
                              const p: Product = {
                                id: Date.now().toString(),
                                name: f.get('name') as string,
                                price: Number(f.get('price')),
                                category: f.get('category') as string,
                                description: f.get('desc') as string,
                                image: (f.get('img') as string) || FALLBACK_IMAGE
                              };
                              setProducts([p, ...products]);
                              setIsAddModalOpen(false);
                            }}>
                              <div className="col-span-2 space-y-1">
                                <label className="text-[10px] font-black uppercase text-stone-400">নাম</label>
                                <input name="name" required className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold" />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase text-stone-400">মূল্য</label>
                                <input name="price" type="number" required className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold" />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase text-stone-400">ক্যাটাগরি</label>
                                <select name="category" className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold">
                                  {['Skin Care', 'Hair Care', 'Body Care', 'Beauty'].map(c => <option key={c}>{c}</option>)}
                                </select>
                              </div>
                              <div className="col-span-2 space-y-1">
                                <label className="text-[10px] font-black uppercase text-stone-400">ইমেজ URL</label>
                                <input name="img" placeholder="https://..." className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold" />
                              </div>
                              <div className="col-span-2 space-y-1">
                                <label className="text-[10px] font-black uppercase text-stone-400">বর্ণনা</label>
                                <textarea name="desc" rows={3} className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold resize-none" />
                              </div>
                              <div className="col-span-2 pt-4">
                                <button type="submit" className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all">পণ্যটি সেভ করুন</button>
                              </div>
                            </form>
                          </div>
                        </div>
                      )}
                    </div>
                  } />

                  <Route path="orders" element={
                    <div className="space-y-8 animate-in fade-in duration-700">
                      <h2 className="text-4xl font-black text-stone-900">অর্ডারসমূহ</h2>
                      <div className="grid gap-6">
                        {orders.length === 0 ? (
                          <div className="bg-white p-20 rounded-[3rem] text-center space-y-4 border border-stone-100">
                            <ShoppingBag size={64} className="mx-auto text-stone-200" />
                            <p className="text-stone-400 font-bold text-xl">এখনও কোনো অর্ডার আসেনি!</p>
                          </div>
                        ) : (
                          orders.map(o => (
                            <div key={o.id} className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm flex flex-col md:flex-row gap-8 items-center hover:border-emerald-100 transition-colors">
                              <div className="flex-1 space-y-4 w-full">
                                <div className="flex items-center justify-between">
                                  <div className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-full uppercase tracking-widest">#{o.id}</div>
                                  <div className="text-stone-400 text-xs font-bold">{new Date(o.date).toLocaleString('bn-BD')}</div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                  <div>
                                    <div className="text-[10px] font-black text-stone-400 uppercase mb-1">কাস্টমার</div>
                                    <div className="font-black text-stone-800 text-lg">{o.customerName}</div>
                                    <div className="text-stone-400 font-bold text-sm">{o.customerPhone}</div>
                                  </div>
                                  <div>
                                    <div className="text-[10px] font-black text-stone-400 uppercase mb-1">আইটেম</div>
                                    <div className="text-stone-600 font-bold text-sm leading-snug">
                                      {o.items.map(i => `${i.name} (${i.quantity}টি)`).join(', ')}
                                    </div>
                                  </div>
                                </div>
                                <div className="pt-2">
                                  <div className="text-[10px] font-black text-stone-400 uppercase mb-1">ডেলিভারি ঠিকানা</div>
                                  <div className="text-stone-500 font-medium text-sm">{o.customerAddress}</div>
                                </div>
                              </div>
                              <div className="w-full md:w-64 space-y-4 bg-stone-50 p-6 rounded-[2rem]">
                                <div className="flex justify-between items-center font-black">
                                  <span className="text-stone-400 text-xs uppercase">মোট বিল</span>
                                  <span className="text-2xl text-emerald-700 tracking-tighter">৳{o.total}</span>
                                </div>
                                {o.status === 'pending' ? (
                                  <button 
                                    onClick={() => updateOrderStatus(o.id)}
                                    className="w-full py-3 bg-stone-900 text-white rounded-xl font-black text-xs hover:bg-emerald-600 transition-all shadow-xl shadow-stone-100 flex items-center justify-center gap-2"
                                  >
                                    <CheckCircle size={14}/> মার্ক অ্যাজ কমপ্লিট
                                  </button>
                                ) : (
                                  <div className="w-full py-3 bg-emerald-100 text-emerald-700 rounded-xl font-black text-xs text-center flex items-center justify-center gap-2">
                                    <CheckCircle size={14}/> কমপ্লিটেড
                                  </div>
                                )}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  } />

                  <Route path="settings" element={
                    <div className="max-w-4xl space-y-12 animate-in fade-in duration-700">
                      <h2 className="text-4xl font-black text-stone-900">সেটিংস</h2>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-10 rounded-[3rem] border border-stone-100 space-y-8 shadow-sm">
                          <div className="flex items-center gap-3 text-emerald-600">
                            <Type size={24} />
                            <h3 className="text-xl font-black text-stone-900">সাধারণ সেটিংস</h3>
                          </div>
                          <div className="space-y-6">
                            <div className="space-y-1">
                              <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest px-2">শপের নাম</label>
                              <input 
                                value={settings.storeName} 
                                onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                                className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest px-2">যোগাযোগের নম্বর</label>
                              <input 
                                value={settings.contactNumber} 
                                onChange={(e) => setSettings({ ...settings, contactNumber: e.target.value })}
                                className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="bg-white p-10 rounded-[3rem] border border-stone-100 space-y-8 shadow-sm">
                          <div className="flex items-center gap-3 text-emerald-600">
                            <Layout size={24} />
                            <h3 className="text-xl font-black text-stone-900">ফুটার ও ঠিকানা</h3>
                          </div>
                          <div className="space-y-6">
                            <div className="space-y-1">
                              <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest px-2">ফুটার ডেসক্রিপশন</label>
                              <textarea 
                                value={settings.footerDescription} 
                                rows={3}
                                onChange={(e) => setSettings({ ...settings, footerDescription: e.target.value })}
                                className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold resize-none leading-relaxed"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest px-2">অফিস ঠিকানা</label>
                              <input 
                                value={settings.address} 
                                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                                className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => alert('সেটিংস সফলভাবে আপডেট করা হয়েছে!')}
                        className="w-full py-6 bg-stone-900 text-white rounded-[2rem] font-black text-xl shadow-2xl hover:bg-emerald-600 transition-all active:scale-[0.98]"
                      >
                        সব সেটিংস সেভ করুন
                      </button>
                    </div>
                  } />
                </Routes>
              </AdminLayout>
            ) : <Navigate to="/admin/login" />
          } />
        </Routes>

        {/* Improved Cart Sidebar */}
        {isCartOpen && (
          <div className="fixed inset-0 z-[100] animate-in fade-in duration-300">
            <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={() => (setIsCartOpen(false), setIsCheckingOut(false))} />
            <div className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-white shadow-2xl transform animate-in slide-in-from-right duration-500 rounded-l-[3rem] overflow-hidden flex flex-col">
              <div className="p-10 border-b border-stone-100 flex items-center justify-between">
                <h2 className="text-3xl font-black flex items-center gap-3"><ShoppingBag className="text-emerald-600" /> আপনার ব্যাগ</h2>
                <button onClick={() => (setIsCartOpen(false), setIsCheckingOut(false))} className="p-3 hover:bg-stone-50 rounded-2xl transition-all"><X size={28} /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide">
                {isCheckingOut ? (
                  <form onSubmit={handleCheckout} className="space-y-8 animate-in slide-in-from-bottom duration-500">
                    <button type="button" onClick={() => setIsCheckingOut(false)} className="flex items-center gap-2 text-emerald-600 font-black mb-4"><ArrowLeft size={18} /> ব্যাগে ফিরে যান</button>
                    <h3 className="text-2xl font-black">শিপিং তথ্য দিন</h3>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest px-2">আপনার নাম</label>
                        <input name="name" required className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold" placeholder="মো: আব্দুল্লাহ" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest px-2">ফোন নম্বর</label>
                        <input name="phone" required className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold" placeholder="01XXXXXXXXX" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest px-2">ঠিকানা</label>
                        <textarea name="address" required rows={3} className="w-full px-6 py-4 bg-stone-50 rounded-2xl border-2 border-stone-50 focus:border-emerald-500 outline-none font-bold resize-none" placeholder="পুরো ঠিকানা এখানে লিখুন..." />
                      </div>
                    </div>
                    <div className="p-6 bg-emerald-50 rounded-[2rem] space-y-2 border border-emerald-100">
                      <div className="flex justify-between font-bold text-emerald-800"><span>মোট মূল্য</span><span>৳{cartTotal}</span></div>
                      <div className="flex justify-between font-bold text-emerald-600"><span>ডেলিভারি চার্জ</span><span>ফ্রি</span></div>
                      <div className="pt-4 border-t border-emerald-200 flex justify-between text-2xl font-black text-emerald-900"><span>সর্বমোট</span><span>৳{cartTotal}</span></div>
                    </div>
                    <button type="submit" className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black text-lg shadow-2xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all">অর্ডার কনফার্ম করুন</button>
                  </form>
                ) : (
                  <>
                    {cart.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20">
                        <div className="w-24 h-24 bg-stone-50 rounded-[2rem] flex items-center justify-center text-stone-200"><ShoppingBag size={48} /></div>
                        <p className="text-stone-400 font-black text-xl">আপনার ব্যাগটি এখন খালি!</p>
                        <button onClick={() => setIsCartOpen(false)} className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-black">কেনাকাটা শুরু করুন</button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {cart.map(item => (
                          <div key={item.id} className="flex gap-6 p-4 bg-stone-50 rounded-[2rem] relative group">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-sm border border-white">
                              <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                            </div>
                            <div className="flex-1 space-y-2">
                              <h4 className="font-black text-stone-800 leading-tight">{item.name}</h4>
                              <div className="text-emerald-700 font-black">৳{item.price}</div>
                              <div className="flex items-center gap-4">
                                <div className="flex items-center bg-white rounded-xl p-1 border border-stone-100">
                                  <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center hover:bg-stone-50 rounded-lg transition-all text-stone-500 font-black">-</button>
                                  <span className="w-10 text-center font-black text-sm">{item.quantity}</span>
                                  <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center hover:bg-stone-50 rounded-lg transition-all text-stone-500 font-black">+</button>
                                </div>
                              </div>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="absolute top-4 right-4 text-stone-300 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>

              {!isCheckingOut && cart.length > 0 && (
                <div className="p-10 border-t border-stone-100 space-y-6 bg-stone-50/50">
                  <div className="flex justify-between items-center px-4">
                    <span className="text-stone-400 font-black uppercase text-sm">মোট বিল</span>
                    <span className="text-3xl font-black text-stone-900 tracking-tighter">৳{cartTotal}</span>
                  </div>
                  <button 
                    onClick={() => setIsCheckingOut(true)}
                    className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black text-xl shadow-2xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95"
                  >
                    চেকআউট করুন
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Router>
  );
};

export default App;
