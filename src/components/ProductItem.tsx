import type { Product } from "../types/inventory";

interface PropItem {
  product: Product;
  handlerDeleteProduct: (id: string) => void;
   handlerEditItem:(prod:Product)=> void
}

export function ProductItem({ product, handlerDeleteProduct ,handlerEditItem}: PropItem) {
  return (
    <article className="product-card">
      <div className="product-card__header">
        <h2>{product.name}</h2>
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-card__details">
        <p><span>Price</span> ${product.price}</p>
        <p><span>Quantity</span> {product.quantity}</p>
      </div>
      <div className="product-card__actions">
        <button className="btn btn-edit" onClick={()=>handlerEditItem(product)}>Edit</button>
        <button className="btn btn-delete" onClick={() => handlerDeleteProduct(product.id)}>Delete</button>
      </div>
    </article>
  );
}
