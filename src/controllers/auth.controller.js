import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";
export const getAuth = async (_req, res) => {
    res.send({ message: "What the hell is even get auth?" });
};
export const register = async (req, res) => {
    const { username, fname, lname, email, password } = req.body;
    const userExists = await prisma.user.findUnique({
        where: { email: email },
    });
    if (userExists) {
        return res
            .json({ error: "User with this email address already exists" })
            .status(400);
    }
    //HashPassword
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    //create user
    const user = await prisma.user.create({
        data: {
            username,
            fname,
            lname,
            email,
            password: hashedPassword,
        },
    });
    res.status(201).json({
        status: "success",
        data: {
            user: {
                id: user.id,
                username: user.username,
                fname: user.fname,
                lname: user.lname,
                email: user.email,
            },
        },
    });
};
