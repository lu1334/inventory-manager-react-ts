import type { Product } from "../types/inventory"

interface PropItem{
    product:Product
    handlerDeleteProduct:(id:string)=>void
}

export function ProductItem({
  product,
  handlerDeleteProduct
}: PropItem
  
) {
  return (
    <>
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Quantity: {product.quantity}</p>
      <button onClick={() => handlerDeleteProduct(product.id)}>Borrar</button>
    </>
  );
}
