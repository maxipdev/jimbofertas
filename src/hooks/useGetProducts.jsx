import { fetchData } from "../fetchData";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useGetProducts = ({ category = null, search = null }) => {
  let URL = `products`;
  if (category) {
    URL = `products/${category}`;
  } else if (search) {
    URL = `products/search?product=${search}`;
  }

  const {
    isLoading,
    isError,
    data,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["products", category, search],
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const path = URL.includes("?")
        ? `${URL}&set=${pageParam}`
        : `${URL}?set=${pageParam}`;

      return await fetchData({ path });
    },
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 10) {
        return undefined;
      }
      // hay mas paginas para traer:
      return allPages.length * 10; // decimos que el proximo llamdo traiga a partir del producto numero 10 + el actual
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 1000 * 60 * 5, // cache fresca por 5 minutos
  });

  // aplanamsos los arreglso
  const products = data ? data.pages.flat() : [];

  return {
    products,
    loading: isLoading,
    error: isError,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  };
};
