
import firebaseApp from "../Config/firebase.js";
import User from "../Models/user.model.js";
import jwt from "jsonwebtoken";
import { getAuth } from "firebase-admin/auth";

const Login = async (req, res) =>
{
    try
    {
        const { firebaseToken } = req.body || {};

        if (!firebaseToken)
        {
            return res.status(400).json({
                message: "Firebase token is required"
            });
        }

        const decodedToken = await getAuth(firebaseApp).verifyIdToken(firebaseToken);

        const { uid, name, email } = decodedToken;

        if (!email)
        {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        let user = await User.findOne({ email });

        if (!user)
        {
            user = await User.create({
                firebaseUid: uid,
                name,
                email
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user
        });

    }
    catch (error)
    {
        console.error("Error during login:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};


const Logout = async (req, res) =>
{
    try
    {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });
    }
    catch (error)
    {
        console.error("Error during logout:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


const ME = async (req, res) =>
{
    try
    {
        return res.status(200).json(req.user);
    }
    catch (error)
    {
        console.error("ME Error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


export { Login, Logout, ME };
