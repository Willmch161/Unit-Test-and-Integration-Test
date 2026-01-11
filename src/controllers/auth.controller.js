const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.register = async(req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ status: 'error', message: "Email and password required" });
        const hashed = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({ data: { email, password: hashed, role: "user" } });
        res.status(201).json({ status: 'success', data: { id: user.id, email: user.email } });
    } catch (err) {
        console.error(err);
        if (err.code === 'P2002') return res.status(409).json({ status: 'error', message: "Email already exists" });
        res.status(500).json({ status: 'error', message: "Server error", details: err.message });
    }
};

exports.login = async(req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ status: 'error', message: "Email and password required" });
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return res.status(401).json({ status: 'error', message: "Invalid credentials" });
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ status: 'error', message: "Invalid credentials" });
        const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || "devsecret", { expiresIn: "1h" });
        res.json({ status: 'success', data: { token } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: 'error', message: "Server error", details: err.message });
    }
};