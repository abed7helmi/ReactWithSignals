import type {ProductModel} from "../model/product.model.ts";
import {computed, signal} from "@preact/signals-react";

const products = signal<ProductModel[]>([
        {id: 1, name: "comp", price: 450, selected: false},
        {id: 2, name: "Printer", price: 450, selected: false},
        {id: 3, name: "smart phone", price: 450, selected: false},
    ]
);

const selectedProducts = computed(() => products.value.filter(p => p.selected).length);
const totalSelectedProducts = computed(() => products.value.filter(p => p.selected)
    .reduce((sum,product) => sum+product.price, 0));

export default function Products() {

    function select(product: ProductModel) {


        const prods = products.value.map(p=> (p.id == product.id) ? {...p, selected : ! product.selected} : p);

        products.value = [...prods]
    }

    return (
        <div className="p-3">
            <ul className="nav nav-pills">
                <li><button> Selected count : {selectedProducts} </button></li>
                <li><button> total: {totalSelectedProducts} </button></li>

            </ul>
            <table className="table table-striped">
                <thead>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Selected</th>
                </thead>
                <tbody>
                {products.value.map(product => (

                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>
                                {product.selected ? (<button onClick={() => select(product)}>Selected</button>) : (
                                    <button onClick={() => select(product)}>NotSelected</button>)}
                            </td>

                        </tr>


                    )
                )}
                </tbody>

            </table>
        </div>
    );

}
