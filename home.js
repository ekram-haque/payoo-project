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
  const totalMoney = parseInt(document.getElementById("totalAmount").innerText);
  //   console.log(totalMoney);
//   condition to validate the value 
  if(bankAcc.length >=11 && pin.length >=4){

      // update the value
  const updateMoney = totalMoney + amount;

  //   console.log(updateMoney);
  // set with innerText to update
  document.getElementById("totalAmount").innerText = updateMoney;

  }else{
    return alert('invalid credential!!!!!')
  }

});
