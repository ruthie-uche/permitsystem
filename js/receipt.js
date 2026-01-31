const params = new URLSearchParams(window.location.search);
const ref = params.get("ref");

const payments = JSON.parse(localStorage.getItem("payments"));
const payment = payments.find(p => p.reference === ref);

document.getElementById("receiptInfo").innerHTML = `
  <p><strong>Receipt No:</strong> RCT-${Date.now()}</p>
  <p><strong>Permit No:</strong> PMT-2024-001</p>
  <p><strong>Amount:</strong> ₦${payment.amount}</p>
  <p><strong>Status:</strong> ${payment.status}</p>
`;

new QRCode(document.getElementById("qrcode"), {
  text: JSON.stringify({
    reference: payment.reference,
    permit: "PMT-2026-001",
    status: "VALID"
  }),
  width: 150,
  height: 150
});
