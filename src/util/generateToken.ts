import jwt, { SignOptions } from "jsonwebtoken";
import { Response } from "express";

export const generateToken = (userId: string, res: Response) => {
	const payload: object = { id: userId };
	const secret: string = process.env.JWT_SECRET as string;

	const token = jwt.sign(payload, secret, {
		expiresIn: 7 * 24 * 60 * 60,
	});

	res.cookie("jwt", token, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
		maxAge: 1000 * 60 * 60 * 24 * 7,
	});

	return token;
};
