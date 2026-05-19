import { verifyToken } from "../lib/auth.js";
import { getDb } from "../lib/db.js";

export const authenticate = async (request, response, next) => {
  try {
    const authorization = request.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
      return response.status(401).json({ message: "Authentication required." });
    }

    const token = authorization.replace("Bearer ", "").trim();
    const payload = verifyToken(token);
    const db = await getDb();
    const user = db.data.users.find((entry) => entry.id === payload.sub);

    if (!user) {
      return response.status(401).json({ message: "Invalid authentication token." });
    }

    request.user = {
      id: user.id,
      email: user.email,
      name: user.name
    };

    return next();
  } catch (error) {
    return response.status(401).json({ message: "Invalid or expired token." });
  }
};