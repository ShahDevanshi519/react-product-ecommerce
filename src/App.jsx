import Product from "./Product";
import Cart from "./Cart";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import './style.css';
function App(){
  return(<>
    <Router>
      <Routes>
        <Route path="/" element={<Product/>}></Route>
        <Route path="/product" element={<Product/>}></Route>
        <Route path="/cart" element={<Cart/>}></Route>
      </Routes>
    </Router>
  </>)
}

export default App