import React, { useState, useEffect } from "react";
import PageWrapper from "../components/layout/PageWrapper";
import ProductCard from "../components/common/ProductCard";
import Loader from "../components/ui/Loader"; // Ensure you have this or remove if not
import api from "../api/client";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Simple Filtering Logic (Frontend side for now)
  const filteredProducts =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <PageWrapper className="px-6 mx-auto max-w-7xl">
      <div className="flex flex-col items-end justify-between pb-6 mb-8 border-b md:flex-row border-zenkai-border">
        <div>
          <h1 className="text-4xl font-bold text-white font-heading">Shop</h1>
          <p className="mt-2 text-zenkai-muted">
            Curated artifacts for your journey.
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <select
            className="px-4 py-2 text-sm border rounded bg-zenkai-primary border-zenkai-border text-zenkai-muted focus:outline-none focus:border-zenkai-highlight"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Jewelry">Jewelry</option>
            <option value="Apparel">Apparel</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center text-zenkai-muted">
              No artifacts found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </PageWrapper>
  );
};

export default Shop;
