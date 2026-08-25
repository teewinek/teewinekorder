const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Teewinek WooCommerce webhook server is running ✅");
});

app.post("/webhook/order", (req, res) => {
  console.log("New WooCommerce order received:");
  console.log(JSON.stringify(req.body, null, 2));

  res.status(200).json({
    success: true,
    message: "Order received"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
