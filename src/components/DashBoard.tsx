import {computed} from "@preact/signals-react";
import {useStore} from "../store/useStore.ts";

export default function  DashBoard() {

    const store = useStore().state;
    const selectedProducts = computed(() => store.products.value.filter(p => p.selected).length);
    const totalSelectedProducts = computed(() => store.products.value.filter(p => p.selected)
        .reduce((sum,product) => sum+product.price, 0));

    return (

        <div className="p-3">
            <ul className="nav nav-pills">
                <li>
                    <button> Selected count : {selectedProducts} </button>
                </li>
                <li>
                    <button> total: {totalSelectedProducts} </button>
                </li>

            </ul>
        </div>
    );


}
