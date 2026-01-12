import { create } from 'zustand';
import { products, categories } from '../data/data';

export const useProductStore = create((set) => ({
    products: products,
    categories: categories,
    selectedCategoryId: 0,

    setCategory: (id) => set({ selectedCategoryId: Number(id) }),

    deleteProduct: (id) =>
        set((state) => ({
            products: state.products.filter((p) => p.id !== id),
        })),

    updateProduct: (updatedProduct) =>
        set((state) => ({
            products: state.products.map((p) =>
                p.id === updatedProduct.id ? updatedProduct : p
            ),
        })),
}));
