const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  console.log("Cookies:", req.cookies);

  const token = req.cookies.token; // ✅ cookie se lo

  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};