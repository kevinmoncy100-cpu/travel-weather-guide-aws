const { Users, UsersDetails } = require('../models/users');
const jwt = require('jsonwebtoken');

// ADD USER

const AddUser = async(data) => {

    try {

        let { username, email, password, address, state, country, role } = data;

        const existingUser = await Users.findOne({ username });

        if (existingUser) {
            throw { status: 400, message: "Username already exists" };
        }

        let userRole = role ? role : "user";

        let newUser = await Users.create({
            username,
            email,
            password,
            role: userRole
        });

        let newUserDetails = await UsersDetails.create({
            userId: newUser._id,
            address,
            state,
            country
        });

        const SECRET_KEY = process.env.SECRET_KEY;

        const token = jwt.sign({ id: newUser._id, role: newUser.role },
            SECRET_KEY, { expiresIn: '3d' }
        );

        return {
            user: newUser,
            userDetails: newUserDetails,
            token
        };

    } catch (err) {
        throw err;
    }
};
// LOGIN USER
const LoginUser = async(username, password) => {
    const user = await Users.findOne({ username });
    if (!user) {
        throw { status: 401, message: "User not found" };
    }

    if (user.password !== password) {
        throw { status: 401, message: "Incorrect password" };
    }

    const SECRET_KEY = process.env.SECRET_KEY;
    const token = jwt.sign({ id: user._id, role: user.role },
        SECRET_KEY, { expiresIn: '3d' }
    );
    return {
        user,
        token
    };
};
// RESET PASSWORD

const ResetPassword = async(username, password) => {
    const user = await Users.findOne({ username });

    if (!user) {
        throw { status: 404, message: "User not found" };
    }

    user.password = password;
    await user.save();
    return user;

};

module.exports = {
    AddUser,
    LoginUser,
    ResetPassword
};