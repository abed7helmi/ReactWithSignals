import {effect, signal} from "@preact/signals-react";
import type {ProductModel} from "../model/product.model.ts";

export class Store {
    products = signal<ProductModel[]>(this.loadState());
    counter : number ;

    constructor() {
        effect(()=>{
            localStorage.setItem("store", JSON.stringify(this.products))
        });

    }

    loadState(){
        const data = localStorage.getItem("store");
        if(data ===undefined) {
            const prods=  JSON.parse(data)
            this.counter = prods.length;
            return prods;
        }else {
            const prods= [
                {id: 1, name: "comp", price: 450, selected: false},
                {id: 2, name: "Printer", price: 450, selected: false},
                {id: 3, name: "smart phone", price: 450, selected: false},
            ]
            this.counter = prods.length;
            return prods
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



    saveProduct(product : ProductModel) {
        const prod = {...product , id :++this.counter};
        this.products.value = [...this.products.value,{...prod}]
    }
}

export const state = new Store();
