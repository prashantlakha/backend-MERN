const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const userModel = require("../model/users.model");
router.post("/create", async (req, res) => {
  const token = req.cookies.Token;
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findOne({
      _id: decoded.id,
    });
    console.log(user);
  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
  res.send("Post created successfully");
});

module.exports = router;
