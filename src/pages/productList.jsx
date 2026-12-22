import "../styles/card.css";

import { useSearchParams } from "react-router-dom";
import { useGetProducts } from "../hooks/useGetProducts";
import { Card } from "../components/card";
import { useRef, useState } from "react";
import { ImageModal } from "../components/imageModal";
import { Skeleton } from "../components/skeleton";
import { useObserver } from "../hooks/useObserver";
import { ErrorPage } from "./errorPage";

export function ProductList({
  title = "Todos los Productos",
  category = null,
}) {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("product");

  const { products, loading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGetProducts({ category, search });

  const [openImage, setOpenImage] = useState(null);
  const observerRef = useRef(null);

  // llama al observador
  useObserver({
    loading,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    observerRef,
  });

  if (loading) {
    return (
      <div className="card-container">
        {Array.from({ length: 10 }).map((_, i) => (
          <Skeleton key={i}></Skeleton>
        ))}
      </div>
    );
  }

  // Condiconal en caso de que no haya ningun resutado en la base de datos
  if (!loading && products.length == 0 && search) {
    return (
      <section>
        <h1>No hay resultados que coincidan con tu busqueda</h1>
      </section>
    );
  } // Redirije en caso de que este vacia y que sea de la dynamic page
  else if (!loading && products.length == 0 && category) {
    return <ErrorPage />;
  }

  return (
    <section>
      <h1>{title}</h1>

      {openImage && (
        <ImageModal
          closeModal={setOpenImage}
          img={openImage.img}
          name={openImage.name}
        />
      )}

      <div className="card-container">
        {products.map((product) => (
          <Card
            status={product.enable}
            key={product.id}
            name={product.name}
            price={product.price}
            img={product.img}
            openImage={setOpenImage}
          />
        ))}
        {isFetchingNextPage ? (
          Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={`skeleton-next-${i}`}></Skeleton>
          ))
        ) : (
          <></>
        )}
      </div>

      {/* observador */}
      <div
        ref={observerRef}
        className="observer"
        style={{ height: "20px" }}
      ></div>
    </section>
  );
}
