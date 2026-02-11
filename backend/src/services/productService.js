const productRepository = require('../repositories/productRepository');

class ProductService {
    async getAllProducts(query = {}) {
        return await productRepository.findAll(query);
    }

    async getProductById(id) {
        const product = await productRepository.findById(id);
        if (!product) {
            throw new Error('Product not found');
        }
        return product;
    }

    async createProduct(productData) {
        return await productRepository.create(productData);
    }

    async updateProduct(id, productData) {
        const product = await productRepository.update(id, productData);
        if (!product) {
            throw new Error('Product not found');
        }
        return product;
    }

    async deleteProduct(id) {
        const product = await productRepository.delete(id);
        if (!product) {
            throw new Error('Product not found');
        }
        return product;
    }
}

module.exports = new ProductService();
