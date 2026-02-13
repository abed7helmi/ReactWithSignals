import {computed, signal} from "@preact/signals-react";

const price = 12000;
const quantity = signal<number>(100);
const total  =computed<number>(() => price * quantity.value);


export default function Product() {
    return(
        <div className="p-3">
            <ul className="list-group">
                <li className="list-group-item">Price : {price}</li>
                <li className="list-group-item">
                    quantity : {quantity.value}
                    <button className="btn btn-primary p-1 m-1" onClick={() => quantity.value --}> - </button>
                    <button className="btn btn-primary p-1 m-1" onClick={() => quantity.value ++}> + </button>
                </li>
                <li className="list-group-item">total : {total.value}</li>

            </ul>
        </div>
    )


}
