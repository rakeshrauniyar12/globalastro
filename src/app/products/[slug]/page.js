"use client";

import ProductDetails from "@/app/components/productdetails/ProductDetails";
import { API_URL } from "@/app/congif";
import { useEffect, useState, use } from "react";

export default function Page({ params }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);

  const { slug } = use(params);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `${API_URL}/product.php?path=get-product-by-slug&slug=${slug}`
        );
        const json = await res.json();

        if (json.ok) {
          setProduct(json.data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError(true);
      }
    };

    fetchProduct();
  }, [slug]);
  
  if (error) {
    return <div>Product not found</div>;
  }
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  if (!product) {
    return <div>Loading...</div>;
  }

  return <ProductDetails product={product} />;
}
