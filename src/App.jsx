import { Route, Routes } from "react-router-dom"
import Header from "./Header/Header";
import SignUp from "./Header/Navbar/Sign Up";
import Pictuare from "./Header/Sliderpicture/Pictuare";
import Login from "./Header/Navbar/Login";
import Footer from "./Footer/Footer";
import Wishlist from "./Wishlist/Wishlist"
import MyAccount from "./MyAccount/MyAccount";
import Component from "./Main/Component";
import Cart from "./Cart/Cart";
import Checkout from "./Checkout/Checkout";
import OurStory from "./Components/OurStory";
import Contact from "./Components/Contact";
import ProductDetails from "./Components/ProductDetails";
import NotFound from "./NotFound";

function App() {
  return (
    <>

        <Routes>
          <Route path="/" element={<Component/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/about" element={<OurStory />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/wishlist" element={<Wishlist/>}/>
          <Route path="myaccount" element={<MyAccount/>}/>
          <Route path="*" element={<NotFound/>}/>
          <Route path="/productdetails/:id" element={<ProductDetails />} />
        </Routes>
        <Footer/>
      <Header />

      <Routes>
        <Route path="/" element={<><Pictuare /><Todays /><Categorie /><Thismonth /><Picturebetween /><Ourproduct /><Featured /></>} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/ProductDetails" element={<ProductDetails />} />
        <Route path="/about" element={<OurStory />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="*" element={<NotFound />} />
      
        <Route path="/Checkout" element={<Checkout />} />

      </Routes>
      <Footer />

    </>
  )
}
export default App;
