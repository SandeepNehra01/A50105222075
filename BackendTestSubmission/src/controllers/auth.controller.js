import bcrypt from "bcrypt";
import { users } from "../models/User.js";
import { signAccessToken, signRefreshToken } from "../utils/token.js";
import { v4 as uuidv4 } from "uuid";

export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  const existing = users.find((u) => u.email === email);
  if (existing) return res.status(400).json({ error: "Email already used" });

  const hash = await bcrypt.hash(password, 10);
  const newUser = {
    id: uuidv4(),
    name,
    email,
    passwordHash: hash,
    role: "user",
  };
  users.push(newUser);

  res.status(201).json({ message: "User created", user: { id: newUser.id, name, email } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  const accessToken = signAccessToken({ id: user.id, role: user.role });
  const refreshToken = signRefreshToken({ id: user.id });

  res.json({
    accessToken,
    refreshToken,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
};
