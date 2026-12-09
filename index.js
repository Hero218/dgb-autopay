const express = require("express");
const app = express();

app.get("/senddgb/:wallet/:amount", async (req, res) => {
  const { wallet, amount } = req.params;
  const apiKey = process.env.DGB_API_KEY;

  if (!apiKey) {
    return res.json({ result: null, message: "Missing DGB_API_KEY in Vercel" });
  }

  return res.json({
    result: null,
    message: "Connect DGB broadcast API using process.env.DGB_API_KEY for " + wallet + " (" + amount + ")"
  });
});

app.get("*", (req, res) => {
  res.status(200).send("DGB Autopay Backend Running");
});

module.exports = app;
