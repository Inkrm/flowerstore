// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// components
import Navbar from './components/navbar';
import Footer from './components/footer';
import ResetPassword from './components/resetPassword';
import SignIn from './components/signIn';
import SignUp from './components/signUp';

// views
import About from './views/About';
import Category from './views/Category';
import Checkout from './views/Checkout';
import Home from './views/Home';
import Product from './views/Product';
import Subscription from './views/Subscription';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/category/:categoryId" element={<Category />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
      
      {/* <Footer /> */}
    </BrowserRouter>
    
  );
}

export default App;