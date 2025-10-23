const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const users = {};

exports.register = async (req, res) => {
  const { username, password } = req.body;
  if (users[username]) return res.status(400).json({ msg: "User exists" });

  const hashed = await bcrypt.hash(password, 10);
  users[username] = { username, password: hashed };
  res.json({ msg: "User registered" });
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = users[username];
  if (!user) return res.status(400).json({ msg: "Invalid user" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ msg: "Wrong password" });

  const token = jwt.sign({ username }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  res.json({ msg: "Login successful", token });
};

exports.validateSession = (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ valid: true, user: decoded.username });
  } catch {
    res.status(401).json({ valid: false });
  }
};
