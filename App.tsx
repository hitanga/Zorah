import React from 'react';
import { HashRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AppProvider } from './context';
import { Navbar, Footer, AdminLayout } from './components/Layout';
import { Home, About, Contact, BlogList, BlogDetail, Login, Register } from './pages/Public';
import { Shop, ProductDetail, Cart, Checkout, Wishlist, MyAccount } from './pages/Shop';
import { AdminDashboard, AdminProducts, AdminOrders } from './pages/Admin';

const PublicLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="account" element={<MyAccount />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="about" element={<About />} />
            <Route path="blog" element={<BlogList />} />
            <Route path="blog/:id" element={<BlogDetail />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout><Outlet /></AdminLayout>}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            {/* Blogs managed similarly to products, ommitted for brevity but structure supports it */}
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;