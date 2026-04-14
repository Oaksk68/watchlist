import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";
import { generateToken } from "../util/generateToken";

interface RegisterReqBody {
	username: string;
	fname: string;
	lname: string;
	email: string;
	password: string;
}

interface LoginReqBody {
	email: string;
	password: string;
}

export const getAuth = async (_req: Request, res: Response) => {
	res.send({ message: "What the hell is even get auth? This is just to test" });
};

export const register = async (req: Request, res: Response) => {
	const { username, fname, lname, email, password }: RegisterReqBody = req.body;

	const userExists = await prisma.user.findUnique({
		where: { email: email },
	});

	if (userExists) {
		return res
			.json({ error: "User with this email address already exists" })
			.status(400);
	}

	//HashPassword
	const salt: string = await bcrypt.genSalt(10);
	const hashedPassword: string = await bcrypt.hash(password, salt);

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

	//generate token
	const token: string = generateToken(user.id, res);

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
		token,
	});
};

export const login = async (req: Request, res: Response) => {
	const { email, password }: LoginReqBody = req.body;

	const user = await prisma.user.findUnique({
		where: { email: email },
	});

	if (!user) {
		return res.json({ error: "Invalid email address or password" }).status(400);
	}

	//verify password
	const isPwdValid: boolean = await bcrypt.compare(password, user.password);

	if (!isPwdValid) {
		return res.json({ error: "Invalid email address or password" }).status(400);
	}

	//generate token
	const token: string = generateToken(user.id, res);

	res.status(201).json({
		status: "success",
		data: {
			user: {
				id: user.id,
				username: user.username,
				email: user.email,
			},
			token,
		},
	});
};

export const logout = async (req: Request, res: Response) => {
	res.cookie("jwt", "", {
		expires: new Date(),
	});

	res.status(200).json({
		status: "success",
		data: {
			message: "Logged out successfully",
		},
	});
};
