const myCheckbox = document.getElementById("myCheckbox");
const visaBtn = document.getElementById("visaBtn");
const masterBtn = document.getElementById("masterBtn");
const payPal = document.getElementById("payPal");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

 mySubmit.onclick = function(){
    if(myCheckbox.checked){
        subResult.textContent = "You are subscribed!"
        if(visaBtn.checked){
            paymentResult.textContent = "You are paying with Visa!"

        }
         else if(masterBtn.checked){
            paymentResult.textContent = "You are paying with MasterCard!"

        }
          else if(payPal.checked){
            paymentResult.textContent = "You are paying with PayPal!"

        }
    }
    else{
        subResult.textContent = "You are NOT subscribed!"
    }
 }