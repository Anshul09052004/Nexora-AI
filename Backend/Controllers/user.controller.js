import firebaseApp from "../Config/firebase.js";
import User from "../Models/user.model.js";
import jwt from "jsonwebtoken";
const Login = async (req, res) => {
    try {
        const { firebaseToken } = req.body || {};
        if (!firebaseToken) {
            return res.status(400).json({ message: "Firebase token is required" });
        }
        const decodedToken = await firebaseApp.auth().verifyIdToken(firebaseToken);
        const { uid, name, email } = decodedToken;
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }
        let user = await User.findOne({ email });
        if (!user) {
            user = await User.create({ firebaseUid: uid, name, email });
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        res.status(200).json({ token, user });
        res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
        return res.status(200).json({ token, user });

    } catch (error) {
        console.error("Error during login:", error);
        res.status(500).json({ message: "Internal server error" });

    }

}
const Logout = async (req, res) => {
    try {
        res.clearCookie("firebaseToken");
        return res.status(200).json({ message: "Logged out successfully" });

    }
    catch (error) {
        console.error("Error during logout:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}
export { Login, Logout };