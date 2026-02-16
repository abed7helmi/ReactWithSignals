
import "bootstrap/dist/css/bootstrap.min.css"
import Products from "./components/products.tsx";
import {BrowserRouter, Route, Routes,Link} from "react-router";
import Product from "./components/Product.tsx";
import NavBar from "./components/Navbar.tsx";
import DashBoard from "./components/DashBoard.tsx";
import AddProduct from "./components/AddProduct.tsx";



export default function App() {
    return (

        <div className="App">
            <BrowserRouter>
                <NavBar></NavBar>
                <DashBoard></DashBoard>
                <Routes>
                    <Route path="/home" element={<Product/>}></Route>
                    <Route path="/products" element={<Products/>}></Route>
                    <Route path="/addProduct" element={<AddProduct/>}></Route>
                </Routes>
            </BrowserRouter>
        </div>




    );
}
