import db from "../helper/db.js";

export async function getUserById(userId) {
  const [user] = await db.query("SELECT * FROM users WHERE id = ?", [userId]);
  return user;
}
