import {effect, signal} from "@preact/signals-react";
import type {ProductModel} from "../model/product.model.ts";

export class Store {
    products = signal<ProductModel[]>(this.loadState());

    constructor() {
        effect(()=>{
            localStorage.setItem("store", JSON.stringify(this.products))
        });

    }

    loadState(){
        const data = localStorage.getItem("store");
        if(data ===undefined) {
            return JSON.parse(data)
        }else {
            return [
                {id: 1, name: "comp", price: 450, selected: false},
                {id: 2, name: "Printer", price: 450, selected: false},
                {id: 3, name: "smart phone", price: 450, selected: false},
            ]
        }
    }



     select(product: ProductModel) {


        const prods = this.products.value.map(p=> (p.id == product.id) ? {...p, selected : ! product.selected} : p);

        this.products.value = [...prods]
    }


    delete(product: ProductModel) {
        const prods = this.products.value.filter(p=>p.id != product.id);
        this.products.value = [...prods]
    }



    saveProduct(prod : ProductModel) {

        this.products.value = [...this.products.value,prod]
    }
}

export const state = new Store();
