import userModel from "../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'



export const register = async(req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if(!name || !email || !password) return res.status(400).json({ message: "Missing fields" });

        const exists = await userModel.findOne({ email });
        if(exists) return res.status(400).json({ message : "email already exist" });

        const hashed = await bcrypt.hash(password, 10);

        const user = await userModel.create({ name, email, password: hashed, role: role || 'employee' });

        res.status(201).json({ message: "Registered Successfully" });

    } catch (error) {
        console.log(error.message)
        res.status(500).json({ message: "Internal server error" })
    }
};

export const login = async(req, res) => {
    try {
        const { email, password } = req.body;
        console.log(email, password)
        if(!email || !password) return res.status(400).json({ message : "Missing fields" });
        
        const user = await userModel.findOne({email});
        if(!user) return res.status(404).json({ message : "User not found" });

        const match = await bcrypt.compare(password, user.password);
        if(!match) return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });
        res.status(200).json({ user, token });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" })
    }
}
 

export const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production"
  });

  return res.json({ message: "Logged out successfully" });
};
