import React, { useEffect, useState } from "react";
import type { Product } from "../types/inventory";

interface PropSaveItem {
  handlerSaveItem: (p: Product) => void;
  editing: Product | null;
}
export function ProductForm({ handlerSaveItem, editing }: PropSaveItem) {
  const [prodText, setProdText] = useState<Product>({
    id: "",
    name: "",
    category: "",
    quantity: 0,
    price: 0,
  });

  useEffect(() => {
    editing
      ? setProdText(editing)
      : setProdText({ id: "", name: "", category: "", quantity: 0, price: 0 });
  }, [editing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalProduct = {
      ...prodText,
      id: prodText.id || crypto.randomUUID(),
    };
     const test = Object.entries(finalProduct)
     const res = test.some(([_,v])=>!v)
     if(res)return 
    handlerSaveItem(finalProduct);

    // Limpiamos el formulario
    setProdText({ id: "", name: "", category: "", quantity: 0, price: 0 });
  };

  const handlerOnchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, value } = e.target;

    if (type === "number") {
      const numValue = value === "" ? 0 : Number(value);
    
      setProdText((prev) => ({ ...prev, [name]: numValue }));
    } else {
      
      setProdText((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <>
      <form className="product-form" onSubmit={(e) => handleSubmit(e)}>
        <div className="form-grid">
          <input
            name="name"
            type="text"
            placeholder="e.g., Laptop"
            value={prodText.name}
            onChange={handlerOnchange}
          />
          <input
            name="category"
            type="text"
            value={prodText.category}
            placeholder="e.g., Electronics"
            onChange={handlerOnchange}
          />
          <input
           name="price"
            type="number"
            placeholder="Price"
            value={prodText.price}
            onChange={handlerOnchange }
          />
          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            value={prodText.quantity}
            onChange={handlerOnchange}
          />
        </div>
        <button className="btn btn-save" type="submit">
          {editing ? "Update" : "Save"}
        </button>
      </form>
    </>
  );
}
