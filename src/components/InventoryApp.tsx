import { useState, useEffect } from "react";
import type { Product } from "../types/inventory";
import { ProductForm } from "./ProductForm";
import { ProductList } from "./ProductList";


export function InventoryApp() {
  const [productList, setProductList] = useState<Product[]>(() => {
    const data = localStorage.getItem("product");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("product", JSON.stringify(productList));
  }, [productList]);

  const handlerAddProduc = (prod: Product) => {
    setProductList((prev) => [...prev,prod]);
  };

  const handlerDeleteProduct = (id:string)=>{
    setProductList(prev=>prev.filter(p=>p.id!==id))
  }
  

  return(
    <>
    <ProductForm handlerAddProduct={handlerAddProduc}/>
    <ProductList productList={productList} handlerDeleteProduct={handlerDeleteProduct} />
    </>
  )
}
