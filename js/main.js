let count = 0;
const countE1 = document.getElementById("count");

// Increase Function

function increase(){
  count ++;
  countE1.innerText = count;
}

// Decrease function
function decrease(){
  count --;
  countE1.innerText = count;
}

// Reset Function
function reset(){
  count = 0;
  countE1.innerText = count;
}