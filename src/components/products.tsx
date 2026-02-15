
import {useStore} from "../store/useStore.ts";





export default function Products() {

    const store = useStore().state;



    return (
        <div className="p-3">
            <button onClick={() => store.saveProduct({id : new Date().getTime(),name : "A",price : 4500,selected : true})} className="btn btn-success">
                ajouter product
            </button>

            <table className="table table-striped">
                <thead>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Selected</th>
                </thead>
                <tbody>
                {store.products.value.map(product => (

                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>
                                {product.selected ? (<button onClick={() => store.select(product)}>Selected</button>) : (
                                    <button onClick={() => store.select(product)}>NotSelected</button>)}
                            </td>
                            <td><button onClick={()=>store.delete(product)} className="btn btn-danger">Delete</button></td>

                        </tr>


                    )
                )}
                </tbody>

            </table>
        </div>
    );

}
