// add money function
document.getElementById("addMoneybtn").addEventListener("click", function (e) {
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
});

// cash out function
document.getElementById("cashOutbtn").addEventListener("click", function () {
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
});

// form toggle feature

document.getElementById("addMoney").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "block";
  document.getElementById("cash-out").style.display = "none";
});
document.getElementById("cashOut").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("cash-out").style.display = "block";
});
