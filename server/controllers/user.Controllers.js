
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

// Register a user
const registerUser = async(req, res) =>{   
    try {
        const userExists = await User.findOne({ email: req.body.email });
        if (userExists) {
            return res.send({
                success: false,
                message: "User Already Exists",
            });
        }
        const newUser = new User(req.body);
        await newUser.save();
        res.send({
            success: true,
            message: "Registration Successful, Please login",
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "An error occurred. Please try again later.",
        });
    }
};

/*-------------------Login-------------- */
const loginUser = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        )
        console.log("token:", token);
        if (!user) {
            return res.send({
                success: false,
                message: "User does not exist. Please register.",
            });
        }
// Simplified password validation (assuming passwords are stored in plain text,which is not recommended)
if (req.body.password !== user.password) {
    return res.send({
        success: false,
        message: "Sorry, invalid password entered!",
    });
}
res.send({
    success: true,
    message: "You've successfully logged in!",
    data: token,
});
} catch (error) {
    console.error(error);
    res.status(500).send({
        success: false,
        message: "An error occurred. Please try again later.",
    });
}
};

//handler for get current user
const getCurrentUser = async(req, res) => {
    const user = await User.findById(req.body.userId).select("-password");
    //accept all other think except password
    res.send({
        success: true, 
        message: "you are authorized to the protected route",
        data: user,

    });
};


module.exports = {
    registerUser, 
    loginUser,
    getCurrentUser,
};