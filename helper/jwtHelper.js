import jwt from "jsonwebtoken";

const JWT_SECRET = "yopiangga";

export function generateToken(payload) {
  console.log("Generating token with payload:", payload);
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}
