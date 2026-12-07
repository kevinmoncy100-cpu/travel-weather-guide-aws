const jwt = require('jsonwebtoken');
const { Users } = require("../models/users");

module.exports = {
    isAdmin: async function(req, res, next) {

        const token = req.headers["token"];

        if (!token) {
            return res.status(401).json({
                status: false,
                message: "Token missing"
            });
        }

        try {

            const decoded = jwt.verify(token, process.env.SECRET_KEY);

            let user = await Users.findOne({
                _id: decoded.id,
                role: "admin"
            });

            if (!user) {
                return res.status(401).json({
                    status: false,
                    message: "Unauthorized"
                });
            }

            req.user = user;
            next();

        } catch (err) {
            return res.status(401).json({
                status: false,
                message: "Invalid or expired token"
            });
        }
    }
};