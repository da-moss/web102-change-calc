
const priceInput = document.getElementById('amount-due');
const paidInput = document.getElementById('amount-received');
const button = document.getElementById('calculate-change');

const dollarsText = document.getElementById('dollars-output');
const quartersText = document.getElementById('quarters-output');
const dimesText = document.getElementById('dimes-output');                   //dictionary for html stuff
const nickelsText = document.getElementById('nickels-output');
const penniesText = document.getElementById('pennies-output');

function showChange(dollars, quarters, dimes, nickels, pennies) {
  dollarsText.textContent = dollars;
  quartersText.textContent = quarters;
  dimesText.textContent = dimes;                                 //hmtl stuff to show change 
  nickelsText.textContent = nickels;
  penniesText.textContent = pennies;
}

function fixInput(input) {
  let value = input.value;

  if (value.indexOf('.') !== -1) {
    let parts = value.split('.');
    let front = parts[0];                       // keeps decimals to 2 and removes all others 
    let back = parts[1] || '';

    if (back.length > 2) {
      back = back.slice(0, 2);
    }

    input.value = front + '.' + back;
  }
}

function calculateChange() {
  let price = parseFloat(priceInput.value);
  let paid = parseFloat(paidInput.value);

  if (isNaN(price) || isNaN(paid) || price < 0 || paid < 0) {                //conditions for showing 0 
    showChange(0, 0, 0, 0, 0);
    return;
  }

  let change = Math.round((paid - price) * 100);

  if (change <= 0) {
    showChange(0, 0, 0, 0, 0);
    return;
  }                                                               //fuckload of math 

  let dollars = Math.floor(change / 100);
  change = change % 100;

  let quarters = Math.floor(change / 25);
  change = change % 25;                                              //converts change into fewest change possible (ie. likes whole bills)
                                                                        
  let dimes = Math.floor(change / 10);
  change = change % 10;

  let nickels = Math.floor(change / 5);
  change = change % 5;

  let pennies = change;

  showChange(dollars, quarters, dimes, nickels, pennies);
}

button.addEventListener('click', calculateChange);

priceInput.addEventListener('input', function () {                                // button and html listener stuff 
  fixInput(priceInput);
});

paidInput.addEventListener('input', function () {
  fixInput(paidInput);
});
