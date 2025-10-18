import { generateToken } from "../helper/jwtHelper.js";
import db from "../helper/db.js";

export async function signIn(email, password) {
  const [user] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

  if (!user) {
    throw new Error("User not found");
  }

  const token = generateToken({ userId: user[0].id });
  return { token, user: user[0] };
}
