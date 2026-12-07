const mongoose = require('mongoose');

const usersSchema = new mongoose.Schema({
    name: {
        type: String,

    },

    username: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: Number
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['user', 'admin'], 
        default: 'user',
    },

    status: {
        type: Boolean,
        default: true,
    },

    address: { type: String },
    state: { type: String },
    country: { type: String },

}, {
    timestamps: true,
});

const Users = mongoose.model('Users', usersSchema);


// ✅ KEEPING UsersDetails (no problem at all)
const usersDetailsSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
    },
}, {
    timestamps: true,
});

const UsersDetails = mongoose.model('UsersDetails', usersDetailsSchema);

module.exports = { Users, UsersDetails };