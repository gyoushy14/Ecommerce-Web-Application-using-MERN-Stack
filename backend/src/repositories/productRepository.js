const Product = require('../models/Product');

class ProductRepository {
    async findAll(filter = {}) {
        return await Product.find(filter);
    }

    async findById(id) {
        return await Product.findById(id);
    }

    async create(productData) {
        return await Product.create(productData);
    }

    async update(id, updateData) {
        return await Product.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });
    }

    async delete(id) {
        return await Product.findByIdAndDelete(id);
    }
}

module.exports = new ProductRepository();
