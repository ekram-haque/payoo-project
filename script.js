// login functionality
document.getElementById("login").addEventListener("click", function (e) {
  e.preventDefault();
  console.log("button pressed");

  // dummy number and pin to login
  const phoneNum = 12345678910;
  const password = 1234;

  //  get mobile num and pin from dom to match with dummy credential
  const mobileNum = parseInt(document.getElementById("phone-num").value);
  const pinNum = parseInt(document.getElementById("pin-num").value);

  // login logic
  if (mobileNum === phoneNum && password === pinNum) {
    console.log("login");
    // if number and pin match then redirect to home page
    window.location.href = "./home.html";
  } else {
    alert("wrong pin");
  }
});
