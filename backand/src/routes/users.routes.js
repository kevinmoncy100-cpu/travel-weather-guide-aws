let router = require("express").Router();

const userController = require('../controller/users.controller');
const { isAdmin } = require('../middlewire/middlewire');
const { Users } = require('../models/users');


// USER REGISTER
router.post('/v1/user/register', userController.AddUser);


// USER LOGIN
router.post('/v1/user/login', userController.LoginUser);

// RESET PASSWORD
router.post('/v1/user/resetPassword', userController.ResetPassword);

// ADMIN 
router.get('/v1/user/list', isAdmin, async(req, res) => {

    try {

        const users = await Users.find().select("-password");

        res.json({
            status: 200,
            message: "Users fetched successfully",
            data: users
        });

    } catch (error) {

        res.status(500).json({
            status: 500,
            message: "Error fetching users"
        });

    }

});


// ADMIN - DELETE USER
router.delete('/v1/user/delete/:id', isAdmin, async(req, res) => {

    try {

        await Users.findByIdAndDelete(req.params.id);

        res.json({
            status: 200,
            message: "User deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            status: 500,
            message: "Delete failed"
        });

    }

});


module.exports = router;