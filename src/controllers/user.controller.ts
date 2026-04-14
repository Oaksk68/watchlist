import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

// export const getUsers = async (_req: Request, res: Response) => {
// 	const users = await prisma.user.findMany();
// 	res.json(users);
// 	res.send({ message: "success" });
// };

// export const getUserById = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	const user = await prisma.user.findUnique({ where: { id: Number(id) } });
// 	if (!user) return res.status(404).json({ error: "User not found" });
// 	res.json(user);
// };

// export const createUser = async (req: Request, res: Response) => {
// 	const { email, name } = req.body;
// 	const user = await prisma.user.create({ data: { email, name } });
// 	res.status(201).json(user);
// };

// export const updateUser = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	const { email, name } = req.body;
// 	const user = await prisma.user.update({
// 		where: { id: Number(id) },
// 		data: { email, name },
// 	});
// 	res.json(user);
// };

// export const deleteUser = async (req: Request, res: Response) => {
// 	const { id } = req.params;
// 	await prisma.user.delete({ where: { id: Number(id) } });
// 	res.status(204).send();
// };
