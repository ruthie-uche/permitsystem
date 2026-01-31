if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "index.html";
}

const permit = JSON.parse(localStorage.getItem("permit"));
const el = document.getElementById("permitStatus");

if (permit.status === "expired") {
  el.innerHTML = `<span class="badge danger">Expired</span>`;
} else if (permit.status === "expiring") {
  el.innerHTML = `<span class="badge warning">Expiring Soon</span>`;
} else {
  el.innerHTML = `<span class="badge success">Active</span>`;
}
