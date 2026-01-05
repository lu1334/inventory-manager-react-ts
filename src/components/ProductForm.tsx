import React, { useState } from "react";
import type { Product } from "../types/inventory";

interface PropAdd{
    handlerAddProduct:(prod:Product)=> void
}
export function ProductForm({handlerAddProduct}:PropAdd) {
  const [prodText, setProdText] = useState<Product>({
    id: "",
    name: "",
    category: "",
    quantity: 0,
    price: 0,
  });

  const createProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = {
        id: crypto.randomUUID(),
        name: prodText.name,
        category: prodText.category,
        quantity: prodText.quantity,
        price: prodText.price,
    };
    setProdText({id: "",
    name: "",
    category: "",
    quantity: 0,
    price: 0,})

    return res
  };

  return (
    <>
      <form onSubmit={(e)=>handlerAddProduct(createProduct(e))}>
        <input
          type="text"
          placeholder="ej: Laptop"
          value={prodText.name}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setProdText((prev) => ({ ...prev,name: event.target.value }))
          }
        />
        <input
          type="text"
          value={prodText.category}
          placeholder="ej: Electrónica"
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setProdText((prev) => ({ ...prev,category: event.target.value }))
          }
        />
         <input
          type="text"
          value={prodText.price}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setProdText((prev) => ({ ...prev,price: Number(event.target.value) }))
          }
        />
         <input
          type="text"
          value={prodText.quantity}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setProdText((prev) => ({ ...prev,quantity: Number(event.target.value) }))
          }
        />
        <button type="submit">Agregar</button>
      </form>
    </>
  );
}
