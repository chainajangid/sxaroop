"use client";

import { useState } from "react";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import AdminNavbar from "../components/AdminNavbar"; // ✅ import navbar

export default function AdminCategories() {
  const [categories, setCategories] = useState([
    { id: "1", name: "Electronics", image: "/electronics.jpg" },
    { id: "2", name: "Fashion", image: "/fashion.jpg" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: "", image: "" });

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    setCategories([
      ...categories,
      {
        id: Date.now().toString(),
        name: newCategory.name,
        image: newCategory.image,
      },
    ]);
    setNewCategory({ name: "", image: "" });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* ✅ Navbar at top */}
      <AdminNavbar />

      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Manage Categories</h1>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <PlusCircle size={18} /> Add Category
          </button>
        </div>

        {/* Add Category Form */}
        {showForm && (
          <form
            onSubmit={handleAddCategory}
            className="bg-gray-900 p-6 rounded-xl shadow-lg mb-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Category Name"
                value={newCategory.name}
                onChange={(e) =>
                  setNewCategory({ ...newCategory, name: e.target.value })
                }
                className="bg-gray-800 border border-gray-700 text-gray-100 rounded-lg p-2 placeholder-gray-400"
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={newCategory.image}
                onChange={(e) =>
                  setNewCategory({ ...newCategory, image: e.target.value })
                }
                className="bg-gray-800 border border-gray-700 text-gray-100 rounded-lg p-2 placeholder-gray-400"
                required
              />
            </div>
            <div className="flex gap-3 mt-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Save Category
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border border-gray-600 px-4 py-2 rounded-lg text-gray-300 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Category Table */}
        <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr
                  key={c.id}
                  className="border-t border-gray-800 hover:bg-gray-850 transition"
                >
                  <td className="p-3">
                    <img
                      src={c.image}
                      alt={c.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="p-3">{c.name}</td>
                  <td className="p-3 text-center">
                    <button className="text-blue-400 hover:text-blue-500 mr-3">
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
