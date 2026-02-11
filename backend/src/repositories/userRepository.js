const User = require('../models/User');

class UserRepository {
    async create(userData) {
        return await User.create(userData);
    }

    async findByEmail(email, selectPassword = false) {
        let query = User.findOne({ email });
        if (selectPassword) {
            query = query.select('+password');
        }
        return await query;
    }

    async findById(id) {
        return await User.findById(id);
    }

    async findAll(filter = {}) {
        return await User.find(filter);
    }

    async update(id, updateData) {
        return await User.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });
    }

    async delete(id) {
        return await User.findByIdAndDelete(id);
    }
}

module.exports = new UserRepository();
