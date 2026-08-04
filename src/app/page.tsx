import ProductCatalog from "../components/ProductCatalog";
import data from "./dummy.json";

async function getProducts() {
  // Simulate fetching
  await new Promise((resolve) =>
    setTimeout(resolve, 500)
  );
  return data;
}

export default async function Home({ searchParams }: { 
  searchParams: Promise<{ 
    category?: string; 
    subcategory?: string; 
    brand?: string 
  }> 
}) {
  
  const params = await searchParams;
  const fetchedData = await getProducts();
  const filteredProducts = params.brand ? 
    fetchedData.products.filter((p:any)=>p.brandId === params.brand) 
    : fetchedData.products;
  
  return (
    <ProductCatalog data={fetchedData} products={filteredProducts} />
  );
}