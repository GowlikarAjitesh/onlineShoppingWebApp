import './App.css'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import MainBlock from './components/mainBlock/MainBlock'
import LoginPage from './pages/auth/LoginPage'
import ProductList from './pages/productDetails/ProductList'
function App() {
  return (
    <div className="container">
      <Header></Header>
      {/* <MainBlock>
      </MainBlock> */}
        <ProductList></ProductList>
        {/* <LoginPage></LoginPage> */}
      {/* <Footer></Footer> */}
    </div>
  )
}

export default App
