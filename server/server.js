const config = require("./config");
const server = require("@passwordless-id/webauthn").server;
const express = require("express");
const app = express();

app.use(express.static("public"));
app.use(express.json());

let status = { live: "offline" };

// establish new challenge, which gets re-generated each use
let challenge = GenerateNewChallenge();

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

// handle registration requests by sending a challenge for them to respond
app.get("/auth/register/options", (req, res) => {
  console.log("Generating new registration challenge");
  challenge = GenerateNewChallenge();
  res.status(200).json({ challenge: challenge });
});

function GenerateNewChallenge() {
  return server.randomChallenge();
}

// verify registration challenge
app.put("/auth/register/verify", async (req, res) => {
  console.log("Verifying registration challenge");
  const expected = {
    challenge: challenge,
    origin: config.origin,
    rpID: config.rpID,
  };

  try {
    const registrationParsed = await server.verifyRegistration(
      req.body,
      expected
    );
    console.log(registrationParsed);
    if (registrationParsed.userVerified === true) res.status(200).send();
    else res.status(400).json("Failed verification!");
  } catch (error) {
    res.status(400).json(error);
  }
});

app.listen(config.port, () => {
  console.log(`Server listening on port ${config.port}`);
});
