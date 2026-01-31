function initiatePayment() {
  const payments = JSON.parse(localStorage.getItem("payments"));
  const reference = "PK-" + Date.now();

  payments.push({
    reference,
    amount: 20000,
    status: "pending",
    date: new Date().toLocaleString()
  });

  localStorage.setItem("payments", JSON.stringify(payments));
  alert("Payment Reference Generated:\n" + reference);

  window.location.href = "history.html";
}
