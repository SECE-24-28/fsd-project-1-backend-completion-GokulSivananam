const User = require("../Models/UserModel");

// POST /api/user/signup
const signupUser = async (req, res) => {
    try {
        const { firstname, lastname, email, phone, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ message: "Email already registered" });
        }

        const newUser = new User({ firstname, lastname, email, phone, password });
        const savedUser = await newUser.save();

        res.status(201).json({
            message: "User registered successfully",
            data: {
                _id:       savedUser._id,
                firstname: savedUser.firstname,
                lastname:  savedUser.lastname,
                email:     savedUser.email,
                role:      savedUser.role,
            },
        });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error: error.message });
    }
};

// GET /api/user/login?email=&password=
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.query;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email, password });

        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        res.status(200).json({
            message: "Login successful",
            data: {
                _id:       user._id,
                firstname: user.firstname,
                lastname:  user.lastname,
                email:     user.email,
                role:      user.role,   // real role from DB
            },
        });
    } catch (error) {
        res.status(500).json({ message: "Error during login", error: error.message });
    }
};

// GET /api/user/all  — admin only
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, "-password"); // exclude passwords
        res.status(200).json({ message: "Users fetched successfully", data: users });
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error: error.message });
    }
};

module.exports = { signupUser, loginUser, getAllUsers };
