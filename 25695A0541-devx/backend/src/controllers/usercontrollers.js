import { registerUser, loginUser } from "../services/authService.js";

export const register = async (req, res) => {
  try {
    await registerUser(req.body.email, req.body.password);
    res.json({ message: "Signup successful" });
  } catch (err) {
    res.status(400).json({ error: err });
  }
};

export const login = async (req, res) => {
  try {
    const token = await loginUser(req.body.email, req.body.password);
    res.json({ token });
  } catch (err) {
    res.status(400).json({ error: err });
  }
};