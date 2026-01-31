function verify() {
  const input = document.getElementById("qrInput").value;
  const result = document.getElementById("result");

  try {
    const data = JSON.parse(input);

    if (data.status === "VALID") {
      result.innerHTML = `
        <span class="badge success">Verified</span><br><br>
        Permit: ${data.permit}<br>
        Reference: ${data.reference}
      `;
    } else {
      result.innerHTML = `<span class="badge danger">Invalid</span>`;
    }
  } catch {
    result.innerHTML = `<span class="badge danger">Invalid QR Data</span>`;
  }
}
