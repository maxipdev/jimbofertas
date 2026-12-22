import "../styles/card.css";

import { useParams } from "react-router-dom";
import { ProductList } from "./productList";

export function DinamicPage() {
  const { category } = useParams();

  return <ProductList title={category} category={category}></ProductList>;
}
