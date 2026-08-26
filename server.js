const express = require("express");

const app = express();

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.send("Hello from Lesson 21 - OpenShift CI/CD! - Deployed by Latchu");
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.get("/version", (req, res) => {
  res.send("Lesson 21 - Version 1");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Application running on port ${PORT}`);
});
