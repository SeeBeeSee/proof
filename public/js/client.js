console.log("Client is live!!");

// Check state ("offline" by default)

// Set state to "online"
SetServerStatus("online");
// Set state to something bad
// SetServerStatus("YEET");
// Set it back offline
// SetServerStatus("offline");
GetServerStatus();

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
