const userService = require('../services/userService');

const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const user = await userService.registerUser({ name, email, password });
        res.status(201).json(user);
    } catch (error) {
        res.status(400);
        next(error);
    }
};

const authUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await userService.loginUser(email, password);
        res.json(user);
    } catch (error) {
        res.status(401);
        next(error);
    }
};

const getUserProfile = async (req, res, next) => {
    try {
        const user = await userService.getUserProfile(req.user._id);
        res.json(user);
    } catch (error) {
        res.status(404);
        next(error);
    }
};

module.exports = {
    registerUser,
    authUser,
    getUserProfile,
};
