"use strict"

import { getData } from "../store/getdata.js";
import { cardProductComponent } from "../components/cardproduct.js";

const productData = await getData("products");
console.log(productData);


//render products
let container = document.getElementById("card-container");

productData.map(product => {
    container.innerHTML += cardProductComponent(product);
});
