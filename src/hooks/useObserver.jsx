import { useEffect } from "react";

export const useObserver = ({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  loading,
  observerRef,
}) => {
  useEffect(() => {
    const elemento = observerRef.current;
    if (!elemento) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(elemento);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, loading]);
};
