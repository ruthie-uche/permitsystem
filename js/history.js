const tbody = document.getElementById("history");
let payments = JSON.parse(localStorage.getItem("payments"));

payments.forEach((p, index) => {
  const tr = document.createElement("tr");

  const badge =
    p.status === "successful"
      ? `<span class="badge success">Successful</span>`
      : `<span class="badge warning">Pending</span>`;

 tr.innerHTML = `
  <td data-label="Reference">${p.reference}</td>
  <td data-label="Amount">₦${p.amount}</td>
  <td data-label="Status">${badge}</td>
  <td data-label="Action">
    ${
      p.status === "pending"
        ? `<button class="warning" onclick="validatePayment(${index})">Validate</button>`
        : `<a href="receipt.html?ref=${p.reference}">View Receipt</a>`
    }
  </td>
`;


  tbody.appendChild(tr);
});

function validatePayment(index) {
  payments[index].status = "successful";
  localStorage.setItem("payments", JSON.stringify(payments));

  let permit = JSON.parse(localStorage.getItem("permit"));
  permit.status = "active";
  localStorage.setItem("permit", JSON.stringify(permit));

  alert("Payment validated successfully");
  location.reload();
}
