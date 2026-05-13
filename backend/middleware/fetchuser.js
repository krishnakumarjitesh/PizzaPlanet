var jwt = require("jsonwebtoken");

const fetchuser = (req, res, next) => {
  // Get the token from the auth header
  const token = req.header("auth-token");
  if (!token) {
    return res.status(401).send({ error: "Please authenticate using a valid token" });
  }

  try {
    const data = jwt.verify(token, "SahebKumar123");
    req.user = data.user; // The user object contains the ID
    next();
  } catch (error) {
    res.status(401).send({ error: "Please authenticate using a valid token" });
  }
};

module.exports = fetchuser;
