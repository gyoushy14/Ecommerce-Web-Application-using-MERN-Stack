import api from './api';
import type { Product } from '../types';

export const getProducts = async (): Promise<Product[]> => {
    const { data } = await api.get('/products');
    return data;
};

export const getProductById = async (id: string): Promise<Product> => {
    const { data } = await api.get(`/products/${id}`);
    return data;
};

export const createProduct = async (productData: Partial<Product>): Promise<Product> => {
    const { data } = await api.post('/products', productData);
    return data;
};

export const updateProduct = async (id: string, productData: Partial<Product>): Promise<Product> => {
    const { data } = await api.put(`/products/${id}`, productData);
    return data;
};

export const deleteProduct = async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
};
