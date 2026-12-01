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
import Todays from "./Main/Todays";
import Categorie from "./Main/Categorie";
import Thismonth from "./Main/Thismonth";
import Picturebetween from "./Main/Picturebetween";
import OurStory from "./Components/OurStory";
import Contact from "./Components/Contact";
import ProductDetails from "./Components/ProductDetails";
import NotFound from "./NotFound";
import Ourproduct from "./Main/Ourproduct";
import Featured from "./Main/Featured";
function App() {
  return (
    <>
      
        <Header />

        <Routes>
          <Route path="/" element={<><Pictuare /><Todays/><Categorie /><Thismonth/><Picturebetween/><Ourproduct/><Featured/></>}/>
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<OurStory />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/wishlist" element={<Wishlist/>}/>
      <Route path="*" element={<NotFound/>}/>
        </Routes>
        <Footer/>
      
    </>
  )
}
export default App;
