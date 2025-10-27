import client from "../../pricing/API/client";
import { toast } from "sonner";

export const fetchProducts = async (filters: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) => {
  try {
    const res = await client.post("/subscriptions/list-products", filters);
    return res.data;
  } catch (error: any) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const deleteProduct = async (productId: number) => {
  try {
    await client.post(`/subscriptions/delete-product/${productId}`);
    toast.success("Product deleted successfully");
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Error deleting product");
  }
};

// ✅ Add Product
export const addProduct = async (data: any) => {
  try {
    const response = await client.post("/subscriptions/add-product", data);
    toast.success("Product added successfully!");
    return response?.data;
  } catch (error: any) {
    console.error("Error adding product:", error);
    toast.error("Failed to add product.");
  }
};

// ✅ Update Product
export const updateProduct = async (id: number, data: any) => {
  try {
    const response = await client.post(`/subscriptions/update-product/${id}`, data);
    toast.success("Product updated successfully!");
    return response?.data;
  } catch (error: any) {
    console.error("Error updating product:", error);
    toast.error("Failed to update product.");
  }
};

// ✅ Get Single Product by ID
export const getProductById = async (id: number) => {
  try {
    const response = await client.get(`/subscriptions/get-product/${id}`);
    return response?.data?.data; // API wraps result as { success, message, data }
  } catch (error: any) {
    console.error("Error fetching product:", error);
    toast.error("Failed to fetch product.");
    return null;
  }
};

