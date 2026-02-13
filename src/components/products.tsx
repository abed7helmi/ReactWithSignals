import type {ProductModel} from "../model/product.model.ts";
import {signal} from "@preact/signals-react";

const products = signal<ProductModel[]>([
        {id: 1, name: "comp", price: 450, selected: false},
        {id: 2, name: "Printer", price: 450, selected: false},
        {id: 1, name: "smart phone", price: 450, selected: false},
    ]
);



export default function Products() {
    return (
        <div>
            <table className="table table-striped">
                <thead>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Selected</th>
                </thead>
                <tbody>
                {products.value.map(product => (

                        <tr>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>
                                {product.selected ? (<button>Selected</button>) : (
                                    <button>NotSelected</button>)}
                            </td>

                        </tr>


                    )
                )}
                </tbody>

            </table>
        </div>
    );

}
