const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.send("Jenkins and docker deployment working fine as expected");
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
