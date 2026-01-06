import { useState, useEffect } from "react";
import type { Product } from "../types/inventory";
import { ProductForm } from "./ProductForm";
import { ProductList } from "./ProductList";
import { totalCalculator } from "../utils/totalCalculator";
import { formatCurrency } from "../utils/formatters";

export function InventoryApp() {
  const [editing, setEditing] = useState<Product | null>(null);
  const [searchItem, setSearchItem] = useState<string>("");
  const [productList, setProductList] = useState<Product[]>(() => {
    const data = localStorage.getItem("product");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("product", JSON.stringify(productList));
  }, [productList]);

  const handlerDeleteProduct = (id: string) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
  };

  const handlerEditItem = (product:Product)=>{
    setEditing(product)
  }
    const itemCount = productList.length;
    const totalInventory = (totalCalculator(productList))
   
  const handlerSaveItem = (prod: Product) => {
    const exists = productList.find((p) => p.id === prod.id);
    if (exists) {
      setProductList((prev) => prev.map((p) => (p.id === prod.id ? prod : p)));
    } else {
      setProductList((prev) => [...prev, prod]);
    }
    setEditing(null);
  };

  const filteredProducts = productList.filter((product) =>
    product.name.toLowerCase().includes(searchItem.toLowerCase())
  );

  return (
    <div className="inventory-app">
      <header className="inventory-header">
        <div>
          <h1 className="app-title">Inventory Manager</h1>
          <p className="app-subtitle">Organize products and stay on top of stock.</p>
        </div>
        <div className="inventory-actions">
          <input
            className="search-input"
            type="text"
            placeholder="Search product..."
            value={searchItem}
            onChange={(e) => setSearchItem(e.target.value)}
          />
          <p className="inventory-count">Items updated: {itemCount}</p>
          <p className="inventory-total">Total inventory : {formatCurrency(totalInventory)}</p>
        </div>
      </header>
      <section className="inventory-body">
        <ProductForm handlerSaveItem={handlerSaveItem} editing={editing} />
        <ProductList
          productList={filteredProducts}
          handlerDeleteProduct={handlerDeleteProduct}
          handlerEditItem={handlerEditItem}
        />
      </section>
    </div>
  );
}
