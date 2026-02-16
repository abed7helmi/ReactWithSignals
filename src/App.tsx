
import "bootstrap/dist/css/bootstrap.min.css"
import Products from "./components/products.tsx";
import DashBoard from "./components/DashBoard.tsx";
import AddProduct from "./components/AddProduct.tsx";

export default function App() {
    return (

        <div className="App">
            <AddProduct></AddProduct>
            <DashBoard/>
            <Products/>
        </div>




    );
}
