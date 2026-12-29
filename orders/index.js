const express = require("express");
const app = express();
app.use(express.json());

let orders = [
  { id: 1, userId: 1, product: "Camisola", total: 29.9 },
  { id: 2, userId: 2, product: "Calças", total: 49.9 },
];

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.post("/orders", (req, res) => {
  const { userId, product, total } = req.body;
  if (!userId || !product || !total) {
    return res.status(400).json({ error: "Campos em falta" });
  }
  const order = { id: Date.now(), userId, product, total };
  orders.push(order);
  res.status(201).json(order);
});

app.get("/orders/user/:userId", (req, res) => {
  const userOrders = orders.filter((o) => o.userId == req.params.userId);
  res.json(userOrders);
});

app.listen(3002, () => {
  console.log("Orders service na porta 3002");
});
