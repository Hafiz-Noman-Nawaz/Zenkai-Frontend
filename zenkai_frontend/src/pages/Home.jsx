import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import Button from "../components/ui/Button";
import ProductCard from "../components/common/ProductCard";
import api from "../api/client";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    // Fetch latest products
    api
      .get("/products")
      .then(({ data }) => {
        // Take the first 3 products as "New Arrivals"
        setFeaturedProducts(data.slice(0, 3));
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zenkai-accent/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/30 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-4xl px-6 mx-auto space-y-8 text-center">
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl font-heading">
            Discover Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zenkai-highlight to-blue-400">
              Inner Strength
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-zenkai-muted">
            Premium anime-inspired jewelry and lifestyle accessories. Curated
            for the modern fan who appreciates subtlety and elegance.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/shop">
              <Button>Explore Collection</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Teaser */}
      <section className="px-6 py-20 mx-auto max-w-7xl">
        <h2 className="mb-12 text-3xl font-bold text-center text-white font-heading">
          New Arrivals
        </h2>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-zenkai-muted">
            Loading artifacts...
          </div>
        )}
      </section>
    </PageWrapper>
  );
};

export default Home;
