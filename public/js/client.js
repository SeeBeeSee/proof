import pwi_client from "https://cdn.jsdelivr.net/npm/@passwordless-id/webauthn@2.0.0";
const client = pwi_client.client;
console.log("Client is live!!");

// event handlers
const registerButton = document.getElementById("client-register-button");
registerButton.addEventListener("click", SendRegisterRequest);

// Check state ("offline" by default)

// Set state to "online"
SetServerStatus("online");
// Set state to something bad
// SetServerStatus("YEET");
// Set it back offline
// SetServerStatus("offline");
GetServerStatus();

function SendRegisterRequest() {
  fetch("auth/register/options")
    .then((res) => res.json())
    .then((data) => {
      console.log("Received challenge: " + data.challenge);
      GenerateRegistrationPayload(data.challenge);
    });
}

async function GenerateRegistrationPayload(challenge) {
  const registration = await client.register({
    user: "Test User",
    challenge: challenge,
    userVerification: true,
  });

  // send the new payload to be verified
  SendRegisterPayload(registration);
}

function SendRegisterPayload(payload) {
  let stringPayload = JSON.stringify(payload);
  console.log(stringPayload);
  fetch(`/auth/register/verify`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: stringPayload,
  }).then((res) => {
    console.log(res);
  });
}

function GetServerStatus() {
  fetch("/status")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
    })
    .catch((err) => console.error("Error fetching server status:", err));
}

function SetServerStatus(state) {
  fetch(`/admin/status/${state}`, {
    method: "PUT",
  })
    .then((res) => {
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      return res.json();
    })
    .then((data) => {
      console.log("Updated server status:", data.live);
    })
    .catch((err) => console.error("Error updating server status:", err));
}
