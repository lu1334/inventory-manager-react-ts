import { ProductItem } from "./ProductItem";
import type { Product } from "../types/inventory";

interface PropShow {
  productList: Product[];
  handlerDeleteProduct: (id: string) => void;
}

export function ProductList({
  productList,
  handlerDeleteProduct,
}: PropShow) {
  return (
    <ul>
      {productList.map((p) => (
        <li key={p.id}>
          <ProductItem product={p} handlerDeleteProduct={handlerDeleteProduct} />
        </li>
      ))}
    </ul>
  );
}
