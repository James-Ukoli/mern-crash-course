import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],

  // --- Helper to manually set products ---
  setProducts: (products) => set({ products }),

  // --- Create Product ---
  createProduct: async (newProduct) => {
    // validation
    if (!newProduct.name || !newProduct.image || !newProduct.price) {
      return { success: false, message: "Please fill in all fields" };
    }

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) {
        return { success: false, message: "Failed to create product" };
      }

      const data = await res.json();
      // ensure data.data exists
      set((state) => ({ products: [...state.products, data.data] }));

      return { success: true, message: "Product created successfully" };
    } catch (err) {
      console.error("Create product error:", err);
      return { success: false, message: "Error creating product" };
    }
  },

  // --- Fetch Products ---
  fetchProducts: async () => {
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();
      set({ products: data.data || [] });
    } catch (err) {
      console.error("Fetch products error:", err);
      set({ products: [] });
    }
  },

  // --- Delete Product ---
  deleteProduct: async (pid) => {
    try {
      const res = await fetch(`/api/products/${pid}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        console.error("Failed to delete product:", res.statusText);
        return { success: false, message: "Failed to delete product" };
      }

      const data = await res.json();

      if (!data.success) {
        return { success: false, message: data.message || "Delete failed" };
      }

      // ✅ update ui immediately , without needing a refresh
      set((state) => ({
        products: state.products.filter((product) => product._id !== pid),
      }));

      return { success: true, message: "Deleted successfully" };
    } catch (err) {
      console.error("Delete product error:", err);
      return { success: false, message: "Error deleting product" };
    }
  },

  updateProduct: async (pid, updatedProduct) => {
    const res = await fetch(`/api/products/${pid}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedProduct),
    });
    const data = await res.json();
    if (!data.success) return { success: false, message: data.message };

    /// update the ui immediately, without needing a refresh
    set((state) => ({
      products: state.products.map((product) =>
        product._id === pid ? data.data : product
      ),
    }));
    return { success: true, message: data.message };
  },
}));
