"use client";

import { useState } from "react";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import AdminNavbar from "../components/AdminNavbar";

export default function AdminProducts() {
  const [products, setProducts] = useState([
    {
      id: "1",
      name: "Modern Chair",
      price: 1299,
      category: "Furniture",
      image: "/chair.jpg",
    },
    {
      id: "2",
      name: "Wireless Headphones",
      price: 2599,
      category: "Electronics",
      image: "/headphones.jpg",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setProducts([
      ...products,
      {
        id: Date.now().toString(),
        name: newProduct.name,
        price: Number(newProduct.price),
        category: newProduct.category,
        image: newProduct.image,
      },
    ]);
    setNewProduct({ name: "", price: "", category: "", image: "" });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100">
      {/* Header */}
      <AdminNavbar />

      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-white">Manage Products</h1>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <PlusCircle size={18} /> Add Product
          </button>
        </div>

        {/* Add Product Form */}
        {showForm && (
          <form
            onSubmit={handleAddProduct}
            className="bg-gray-800 p-6 rounded-xl shadow-md mb-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                className="bg-gray-900 border border-gray-700 rounded-lg p-2 text-white placeholder-gray-400"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                className="bg-gray-900 border border-gray-700 rounded-lg p-2 text-white placeholder-gray-400"
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="bg-gray-900 border border-gray-700 rounded-lg p-2 text-white placeholder-gray-400"
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
                className="bg-gray-900 border border-gray-700 rounded-lg p-2 text-white placeholder-gray-400"
                required
              />
            </div>
            <div className="flex gap-3 mt-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Save Product
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border border-gray-600 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-800"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Product Table */}
        <div className="bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-700 text-gray-200">
              <tr>
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-gray-700">
                  <td className="p-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="p-3 text-gray-100">{p.name}</td>
                  <td className="p-3 text-gray-300">{p.category}</td>
                  <td className="p-3 text-blue-400">₹{p.price}</td>
                  <td className="p-3 text-center">
                    <button className="text-blue-400 hover:text-blue-500 mr-3">
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-400 hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
