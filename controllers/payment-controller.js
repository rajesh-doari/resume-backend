const razorpay = require("../config/razorpay");

const payment = async (req, res) => {
  try {
    const { amount, currency = "INR" } = req.body;
    const options = {
      amount,
      currency,
      receipt: `receipt_${Date.now()}`,
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = payment;
