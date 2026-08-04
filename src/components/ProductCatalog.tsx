"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

const ProductCatalog = ({data, products}: {data: any, products: any}) => {
  const router = useRouter();
  const params = useSearchParams();

  const [category, setCategory] = useState<string>(params.get("category") ?? "");
  const [subcategory, setSubcategory] = useState<string>(params.get("subcategory") ?? "");
  const [brand, setBrand] = useState<string>(params.get("brand") ?? "");

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 700);
  }, []);

  const handleCategory = (e:React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value);

    // reset lower cascade filters
    setSubcategory("");
    setBrand("");
  };

  const handleSubcategory = (e:React.ChangeEvent<HTMLSelectElement>) => {
    setSubcategory(e.target.value);

    // reset lower cascade filters
    setBrand("");
  };

  const handleBrand = (e:React.ChangeEvent<HTMLSelectElement>) => {
    setBrand(e.target.value);
  };

  const handleFilter = () => {
    const newParams = new URLSearchParams(params);
    category ? newParams.set("category", category) : newParams.delete("category");
    subcategory ? newParams.set("subcategory", subcategory) : newParams.delete("subcategory");
    brand ? newParams.set("brand", brand) : newParams.delete("brand");
    router.push(`?${newParams.toString()}`);
  };

  const handleReset = () => {
    setCategory("");
    setSubcategory("");
    setBrand("");
    router.push("/");
  };

  const subcategoriesOptions = data.subCategories.filter((item:any) => item.categoryId === category);
  const brandsOptions = data.brands.filter((item:any) => item.subCategoryId === subcategory);

  return (
    <div className="mx-2">
    
      <div className="product-breadcrumb my-2 flex gap-2" aria-label="breadcrumb">

        <select name="category" value={category} onChange={handleCategory} autoComplete="off" className="border px-2">
          <option value="">Select Category</option>
          {data.categories.map((category:any, idx:number) => (
            <option key={idx} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
  
        <select name="subcategory" value={subcategory} disabled={!category} onChange={handleSubcategory} autoComplete="off" className="border px-2 disabled:opacity-50">
          <option value="">Select Subcategory</option>
            {subcategoriesOptions.map((item:any, idx:number) => (
              <option key={idx} value={item.id}>
                {item.name}
              </option>
            ))}
        </select>
  
        <select name="brand" value={brand} disabled={!subcategory} onChange={handleBrand} autoComplete="off" className="border px-2 disabled:opacity-50">
          <option value="">Select Brand</option>
          {brandsOptions.map((item:any, idx:number) => (
            <option key={idx} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <button onClick={handleReset} disabled={!category} className="border px-2 disabled:opacity-50">Reset</button>
        <button onClick={handleFilter} disabled={!brand} className="border px-2 disabled:opacity-50">Filter</button>
      </div>

      <section className="grid grid-cols-4 gap-4">
      {loading ? (
        <div className="col-span-4 text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      ) : (
        products.map((product:any) => (
          <ProductCard key={product.id} product={product} />
        ))
      )}
      </section>
    
  </div>
  );
};

export default ProductCatalog;