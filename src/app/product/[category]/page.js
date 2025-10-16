import ProductCategory from "@/app/components/productcategory/ProductCategory";
import { API_URL } from "@/app/congif";
import ProductCategoryClient from "./ProductCategoryClient";

export async function generateStaticParams() {
  try {
    const response = await fetch(`${API_URL}/category.php?path=get-category-all-slug`);
    const posts = await response.json();
    
    
    if (!posts?.data) {
      return [{ category: "all-products" }];
    }
    
    return posts.data.map((post) => ({
      category: post.slug
    }));
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [{ category: "all-products" }];
  }
}

export default async function Page({ params }) {
 
  const { category } = await params;
   console.log("Inside page",category)
  return <ProductCategoryClient category={category} />;
}