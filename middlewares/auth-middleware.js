const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = async (req, res, next) => {
  try {
    // extract token
    // console.log("req.body.token", req.body.token);
    // console.log("req.cookies.token", req.cookies.token);
    // console.log("req.header", req.header);

    const token =
      // req.body.token ||
      req.cookies.token || req.header("Authorization").replace("Bearer ", "");

    // token is missing>
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token is missing",
      });
    }

    // verify token
    try {
      const decode = await jwt.verify(token, process.env.JWT_SECRET);
      req.user = decode;
    } catch (error) {
      // verification - issue
      return res.status(401).json({
        success: false,
        message: "token is invalid",
      });
    }

    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while validating the token",
    });
  }
};
