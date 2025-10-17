import express from "express";
import * as User from "../data/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

router.get("/", (req, res) => {
  const users = User.getUsers();
  res.status(200).json(users);
});

router.get("/:id", (req, res) => {
  const user = User.getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(user);
});
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Missing data" });
  }
  const salt = await bcrypt.genSalt();
  const hashedPassword = await bcrypt.hash(password, salt);
  const saved = User.saveUser(name, email, hashedPassword);
  const user = User.getUserById(saved.lastInsertRowid);
  delete user.password;
  res.status(201).json(user);
});
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Missing required data" });
  }
  const user = Users.getUserByEmail(email);
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  if (!bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  const token = jwt.sign(`userid: ${user.id}`, "secret_key", {
    expiresIn: "30m",
  });
  res.json({ token });
});

function auth(req, res, next) {
  const accessToken = req.headers.authorization;
  if (!accessToken) {
    return res.status(401).json(console.error("Missing shit"));
  }
  const now = Math.floor(Date.now() / 1000);
  const token = jwt.verify(accessToken.split("")[1], "secret_key");
  if (!token || !token.exp || token.exp < now) {
    return res.status(403).json({ message: "Token expired" });
  }
  res.userId = token.userId;
  next();
}
router.put("/:id", (req, res) => {
  const { name, email, password } = req.body;
  const id = req.params.id;
  let user = User.getUserById(id);
  if (!name || !email || !password) {
    return res.status(400).json({ message: "No data" });
  }
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  const salt = bcrypt.genSaltSync();
  const hashedPassword = bcrypt.hashSync(password, salt);
  User.updateUser(id, name, email, hashedPassword);
  user = User.getUserById(id);
  delete user.password;
  res.status(200).json(user);
});

router.delete("/:id", (req, res) => {
  const id = req.params.id;
  const user = User.getUserById(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  User.deleteUser(id);
  res.status(200).json({ message: "Delete successful" });
});

export default router;
