const userRepository = require('../repositories/userRepository');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

class UserService {
    async registerUser({ name, email, password }) {
        const userExists = await userRepository.findByEmail(email);

        if (userExists) {
            throw new Error('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await userRepository.create({
            name,
            email,
            password: hashedPassword,
        });

        if (user) {
            return {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            };
        } else {
            throw new Error('Invalid user data');
        }
    }

    async loginUser(email, password) {
        const user = await userRepository.findByEmail(email, true);

        if (user && (await bcrypt.compare(password, user.password))) {
            return {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            };
        } else {
            throw new Error('Invalid email or password');
        }
    }

    async getUserProfile(id) {
        const user = await userRepository.findById(id);

        if (user) {
            return {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            };
        } else {
            throw new Error('User not found');
        }
    }
}

module.exports = new UserService();
