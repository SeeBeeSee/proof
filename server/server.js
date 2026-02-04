const express = require("express");
const app = express();

app.use(express.static("public"));

let status = { live: "offline" };

app.get("/status", (req, res) => {
  res.json(status);
});

app.put("/admin/status/:state", (req, res) => {
  if (req.params.state !== "online" && req.params.state !== "offline") {
    // only permit these string values, not objects
    res.status(400).json({ error: "Invalid state submitted" });
    return;
  }

  // Check for authorization here
  // Return 403 status if not authorized

  status.live = req.params.state;
  res.status(200).json(status);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
