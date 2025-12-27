import React, { useState, useEffect } from "react";
import PageWrapper from "../../components/layout/PageWrapper";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import api, { uploadImage } from "../../api/client"; // Import the new helper

const AdminProducts = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState(null);

  // Form State
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    stock: "",
  });

  // 1. Fetch Products from Backend on Load
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/products");
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  };

  // 2. Handle File Selection
  const handleFileChange = (e) => {
    setSelectedImages(e.target.files);
  };

  // 3. Handle Submit (Real Backend Call)
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", newProduct.name);
      formData.append("price", newProduct.price);
      formData.append("category", newProduct.category);
      formData.append("description", newProduct.description);
      formData.append("stock", newProduct.stock);

      // Append all selected images
      if (selectedImages) {
        for (let i = 0; i < selectedImages.length; i++) {
          formData.append("images", selectedImages[i]);
        }
      }

      // Send to Backend
      await uploadImage(formData);

      // Refresh list and reset form
      await fetchProducts();
      setIsAdding(false);
      setNewProduct({
        name: "",
        price: "",
        category: "",
        description: "",
        stock: "",
      });
      setSelectedImages(null);
      alert("Product created successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to create product");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper className="px-6 mx-auto max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white font-heading">
          Product Management
        </h1>
        <Button onClick={() => setIsAdding(!isAdding)}>
          {isAdding ? "Cancel" : "+ Add Product"}
        </Button>
      </div>

      {isAdding ? (
        <div className="max-w-2xl p-8 mx-auto border bg-zenkai-primary rounded-xl border-zenkai-border animate-fade-in">
          <h2 className="mb-6 text-xl font-bold text-white">
            Add New Artifact
          </h2>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <Input
              label="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Price ($)"
                type="number"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                required
              />
              <Input
                label="Stock Qty"
                type="number"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, stock: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-zenkai-muted">
                Category
              </label>
              <select
                className="w-full px-4 py-3 text-white border rounded bg-zenkai-dark border-zenkai-border focus:border-zenkai-highlight"
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                required
              >
                <option value="">Select Category</option>
                <option value="Jewelry">Jewelry</option>
                <option value="Apparel">Apparel</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-zenkai-muted">
                Description
              </label>
              <textarea
                className="w-full h-32 px-4 py-3 text-white border rounded bg-zenkai-dark border-zenkai-border focus:outline-none focus:border-zenkai-highlight"
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, description: e.target.value })
                }
                required
              />
            </div>

            {/* Real File Input */}
            <div className="p-8 text-center transition-colors border-2 border-dashed rounded-lg border-zenkai-border hover:border-zenkai-highlight">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="block w-full text-sm cursor-pointer text-zenkai-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-zenkai-accent file:text-white hover:file:bg-teal-700"
              />
              <p className="mt-2 text-xs text-zenkai-muted">
                Recommended: 1080x1080px (JPG/PNG)
              </p>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Uploading..." : "Create Product"}
            </Button>
          </form>
        </div>
      ) : (
        <div className="overflow-hidden border bg-zenkai-primary rounded-xl border-zenkai-border">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-sm uppercase bg-zenkai-dark/50 text-zenkai-muted">
                <th className="p-4">Image</th>
                <th className="p-4">Name</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zenkai-border">
              {products.map((p) => (
                <tr key={p._id} className="transition-colors hover:bg-white/5">
                  <td className="p-4">
                    {p.images && p.images[0] ? (
                      <img
                        src={`http://localhost:5000${p.images[0]}`}
                        alt={p.name}
                        className="object-cover w-12 h-12 rounded bg-zenkai-dark"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-12 h-12 text-xs rounded bg-zenkai-dark">
                        No Img
                      </div>
                    )}
                  </td>
                  <td className="p-4 font-medium text-white">{p.name}</td>
                  <td className="p-4 text-zenkai-muted">${p.price}</td>
                  <td className="p-4 text-zenkai-muted">{p.stock}</td>
                  <td className="p-4">
                    <button className="text-sm text-red-400 hover:text-red-300 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-zenkai-muted">
                    No products found. Add one above!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </PageWrapper>
  );
};

export default AdminProducts;
