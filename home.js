function activeCard(id) {
  const cards = document.getElementsByClassName("cards");
  for (const card of cards) {
    // console.log(card)
    card.classList.remove("bg-[#0874f20d]", "border-[#0874F2]");
  }
  document
    .getElementById(id)
    .classList.add("bg-[#0874f20d]", "border-[#0874F2]");
  document.getElementById(id).classList.remove("border-gray-400");
}

function activeForm(form1, form2, form3, form4, form5, form6) {
  document.getElementById(form1).style.display = "block";
  document.getElementById(form2).style.display = "none";
  document.getElementById(form3).style.display = "none";
  document.getElementById(form4).style.display = "none";
  document.getElementById(form5).style.display = "none";
  document.getElementById(form6).style.display = "none";
}

const transactionList = [];

// add money function
document.getElementById("addMoney-btn").addEventListener("click", function (e) {
  e.preventDefault();
  // console.log('btn clicked')
  //   get all value from the form
  const bankName = document.getElementById("bankName").value;
  const bankAcc = document.getElementById("bankAccNum").value;
  const amount = parseInt(document.getElementById("moneyAmount").value);
  const pin = document.getElementById("pinNumber").value;
  //   console.log(bankName, bankAcc, amount, pin);
  // get the total money from nav to update money
  let totalMoney = parseInt(document.getElementById("totalAmount").innerText);

  //   console.log(totalMoney);
  //   condition to validate the value
  if (bankAcc.length >= 11 && pin.length >= 4) {
    // update the value
    const updateMoney = totalMoney + amount;

    //   console.log(updateMoney);
    // set with innerText to update
    document.getElementById("totalAmount").innerText = updateMoney;
  } else {
    return alert("invalid credential!!!!!");
  }

  const data = {
    name: "add money",
    date: new Date().toLocaleTimeString(),
  };
  transactionList.push(data);
  console.log(transactionList);
});

// cash out function
document.getElementById("cashOut-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const agentNum = document.getElementById("agentNum").value;
  const cashoutMoney = parseInt(document.getElementById("cashoutMoney").value);
  const cashoutpin = document.getElementById("cashoutpin").value;
  // get the total money from nav to update money
  let totalMoney = parseInt(document.getElementById("totalAmount").innerText);
  //   condition to validate the value
  if (agentNum.length >= 11 && cashoutpin.length >= 4) {
    // store new balance
    const newMoney = totalMoney - cashoutMoney;
    // set with innerText to update
    document.getElementById("totalAmount").innerText = newMoney;
  } else {
    return alert("invalid credential!!!!!");
  }

  const data = {
    name: "cash out",
    date: new Date().toLocaleTimeString(),
  };
  transactionList.push(data);
  console.log(transactionList);
});

// transaction list
document.getElementById("Transactions").addEventListener("click", function () {
  console.log("click");
  console.log(transactionList);
  const transactionContainer = document.getElementById("transaction-container");
  transactionContainer.innerText = "";
  for (const data of transactionList) {
    const div = document.createElement("div");
    div.innerHTML = `
     <div class="flex justify-between items-center rounded-lg bg-white p-3 mt-4">
          <div class="flex items-center">
            <div class="rounded-full p-3 bg-[#F4F5F7]">
              <img src="./assets/wallet1.png" alt="" />
            </div>
            <div class="ml-3">
              <h4 class="font-semibold">${data.name}</h4>
              <p class="text-gray-400">${data.date}</p>
            </div>
          </div>
          <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
    `;
    transactionContainer.appendChild(div);
  }
});

// form toggle feature

document.getElementById("addMoney").addEventListener("click", function () {
  activeForm(
    "add-money",
    "cash-out",
    "transfer-money",
    "get-bonus",
    "pay-bill",
    "Transactions-list",
  );
  activeCard("addMoney");
});

document.getElementById("cashOut").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("cash-out").style.display = "block";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("Transactions-list").style.display = "none";
  activeForm(
    "cash-out",
    "add-money",
    "transfer-money",
    "get-bonus",
    "pay-bill",
    "Transactions-list",
  );

  activeCard("cashOut");
});

document.getElementById("transferMoney").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("transfer-money").style.display = "block";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("Transactions-list").style.display = "none";
  activeForm(
    "transfer-money",
    "cash-out",
    "add-money",

    "get-bonus",
    "pay-bill",
    "Transactions-list",
  );

  activeCard("transferMoney");
});

document.getElementById("getBonus").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "block";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("Transactions-list").style.display = "none";
  activeForm(
    "get-bonus",
    "cash-out",
    "add-money",
    "transfer-money",

    "pay-bill",
    "Transactions-list",
  );

  activeCard("getBonus");
});

document.getElementById("payBill").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "block";
  document.getElementById("Transactions-list").style.display = "none";
  activeForm(
    "pay-bill",
    "cash-out",
    "add-money",
    "transfer-money",
    "get-bonus",

    "Transactions-list",
  );

  activeCard("payBill");
});

document.getElementById("Transactions").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("get-bonus").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("Transactions-list").style.display = "block";
  activeForm(
    "Transactions-list",
    "cash-out",
    "add-money",
    "transfer-money",
    "get-bonus",
    "pay-bill",
  );

  activeCard("Transactions");
});

document.getElementById("logout").addEventListener("click", function () {
  window.location.href = "./index.html";
});
