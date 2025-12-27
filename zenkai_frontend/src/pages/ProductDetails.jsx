import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import api from "../api/client";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // Real API call to get single product
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error("Error loading product", err);
        setError("Artifact not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;

  if (error || !product)
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-zenkai-muted gap-4">
        <p>{error || "Product not found"}</p>
        <Button variant="outline" onClick={() => navigate("/shop")}>
          Return to Shop
        </Button>
      </div>
    );

  // Construct valid Image URL
  const imageUrl = product.images?.[0]
    ? `http://localhost:5000${product.images[0]}`
    : null;

  return (
    <PageWrapper className="px-6 py-12 mx-auto max-w-7xl">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative overflow-hidden border aspect-square bg-zenkai-primary rounded-2xl border-zenkai-border"
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zenkai-dark via-slate-800 to-zenkai-accent/20">
              <span className="text-4xl font-heading text-white/20">
                ZENKAI
              </span>
            </div>
          )}
        </motion.div>

        {/* Details Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            <span className="text-sm font-semibold tracking-wider uppercase text-zenkai-highlight">
              {product.category}
            </span>
            <h1 className="mt-2 text-4xl font-bold text-white font-heading">
              {product.name}
            </h1>
            <p className="mt-2 text-2xl text-zenkai-muted">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <p className="leading-relaxed whitespace-pre-line text-zenkai-muted">
            {product.description}
          </p>

          <div className="pt-6 border-t border-zenkai-border">
            <div className="flex items-center gap-4">
              <Button onClick={() => addToCart(product)} className="flex-1">
                Add to Cart
              </Button>
            </div>
            <p className="mt-4 text-xs text-zenkai-muted">
              * Free shipping on orders over $50. <br />* 30-day money-back
              guarantee.
            </p>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default ProductDetails;
