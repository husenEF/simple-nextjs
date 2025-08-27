"use client";

import { useEffect, useState } from "react";

interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: ProductDimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ProductReview[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: ProductMeta;
  thumbnail: string;
  images: string[];
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const useProduct = () => {
  const [product, setProduct] = useState<Product[]>([]);
  const [isSearch, setIsSearch] = useState(false);
  const [searchData, setSearchData] = useState<Product[]>([]);
  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setProduct(data.products);
    };
    fetchProducts();
  }, []);

  const onSearch = (searchText: string) => {
    setIsSearch(searchText !== "");
    if (searchText !== "") {
      const resultData = product.filter((item) =>
        item.title.toLowerCase().includes(searchText.toLowerCase()),
      );
      setSearchData(resultData);
    } else {
      setSearchData([]);
    }
  };

  return { products: isSearch ? searchData : product, onSearch };
};

export default useProduct;
