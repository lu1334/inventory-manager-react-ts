import { ProductItem } from "./ProductItem";
import type { Product } from "../types/inventory";

interface PropShow {
  productList: Product[];
  handlerDeleteProduct: (id: string) => void;
  handlerEditItem:(prod:Product)=>void
}

export function ProductList({ productList, handlerDeleteProduct,handlerEditItem }: PropShow) {
  return (
    <ul className="product-list">
      {productList.map((p) => (
        <li className="product-list-item" key={p.id}>
          <ProductItem
            product={p}
            handlerDeleteProduct={handlerDeleteProduct}
            handlerEditItem={handlerEditItem}
          />
        </li>
      ))}
    </ul>
  );
}
