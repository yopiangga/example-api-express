import jwt from "jsonwebtoken";

const jwtAuth = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  jwt.verify(token, "yopiangga", (err, payload) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
    req.payload = payload;
    next();
  });
};

export default jwtAuth;
