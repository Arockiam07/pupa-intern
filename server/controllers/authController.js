const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Hardcoded JWT Secret
const JWT_SECRET = 'sdfghwertyh';

exports.register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // Simple check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        // Create user
        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        // Create token
        const token = jwt.sign({ userId: newUser._id }, JWT_SECRET);

        res.status(201).json({
            token,
            user: { id: newUser._id, name: newUser.name, email: newUser.email }
        });
    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user || !user.isActive) {
            return res.status(400).json({ message: 'User not found or account is unavailable' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        // Create token
        const token = jwt.sign({ userId: user._id }, JWT_SECRET);

        res.json({
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        next(error);
    }
};
exports.updateProfile = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { name, email },
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            user: { id: updatedUser._id, name: updatedUser.name, email: updatedUser.email }
        });
    } catch (error) {
        next(error);
    }
};

exports.deactivateAccount = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndUpdate(id, { isActive: false }, { new: true });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({ message: 'Account deactivated successfully' });
    } catch (error) {
        next(error);
    }
};

exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find({ isActive: true }).select('name email _id');
        res.json(users);
    } catch (error) {
        next(error);
    }
};
