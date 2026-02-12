import "./App.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import MainBlock from "./components/mainBlock/MainBlock";
import LoginPage from "./pages/auth/LoginPage";
import ProductList from "./pages/productDetails/ProductList";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import CartPage from "./pages/cart/cartPage";

function App() {
  return (
    <div className="container">
      <Header></Header>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route
          path="/product-list"
          element={<ProductList></ProductList>}
        ></Route>
        <Route path="/cart" element={<CartPage></CartPage>}></Route>
      </Routes>

      <MainBlock></MainBlock>
      <Footer></Footer>
    </div>
  );
}

export default App;
