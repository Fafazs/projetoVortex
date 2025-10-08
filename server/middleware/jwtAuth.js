import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "segredo123";

export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token not provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded; // coloca o usuário decodificado no req
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token." });
  }
}