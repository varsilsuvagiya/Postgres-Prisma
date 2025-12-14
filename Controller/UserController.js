import prisma from "../DB/db.config.js";

/* CREATE USER */
export const createUser = async (req, res) => {
    try {
        const { email, name } = req.body;

        if (!email || !name) {
            return res.status(400).json({ error: "Email and name are required" });
        }

        const newUser = await prisma.user.create({
            data: { email, name },
        });

        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* GET ALL USERS */
export const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* GET USER BY ID */
export const getUserById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const user = await prisma.user.findUnique({
            where: { id },
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* UPDATE USER */
export const updateUser = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { email, name } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id },
            data: { email, name },
        });

        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* DELETE USER */
export const deleteUser = async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.user.delete({
            where: { id },
        });

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
