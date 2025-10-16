import ProductDetails from "@/app/components/productdetails/ProductDetails";
import { API_URL } from "@/app/congif";

export async function generateStaticParams() {
  const posts = await fetch(
    `${API_URL}/product.php?path=get-product-all-slug`
  ).then((res) => res.json());
  return posts?.data?.map((post) => ({
    slug: post.slug,
  }));
}
export default async function Page({ params }) {
 const { slug } = await params;

  

  return <ProductDetails slug={slug} />;
}
