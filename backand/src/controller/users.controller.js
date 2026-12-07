const userService = require('../services/user.service.js');

const AddUser = async(req, res) => {
    try {
        const userDetails = await userService.AddUser(req.body);
        return res.status(200).json({
            status: 200,
            message: "User Added successfully",
            data: userDetails
        });
    } catch (error) {
        return res.status(error.status || 500).json({
            status: error.status || 500,
            message: error.message || "Something went wrong",
            data: null
        });
    }
};

const LoginUser = async(req, res) => {
    try {
        const { username, password } = req.body;

        const user = await userService.LoginUser(username, password);

        return res.status(200).json({
            status: 200,
            message: "Login successful",
            data: user
        });

    } catch (error) {
        return res.status(401).json({
            status: 401,
            message: error.message || "Invalid credentials",
            data: null
        });
    }
};


// RESET PASSWORD CONTROLLER
const ResetPassword = async(req, res) => {

    try {

        const { username, password } = req.body;

        const user = await userService.ResetPassword(username, password);

        return res.status(200).json({
            status: 200,
            message: "Password updated successfully",
            data: user
        });

    } catch (error) {

        return res.status(error.status || 500).json({
            status: error.status || 500,
            message: error.message || "Reset password failed",
            data: null
        });

    }

};


module.exports = {
    AddUser,
    LoginUser,
    ResetPassword
};