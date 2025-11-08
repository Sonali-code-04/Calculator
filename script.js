let currentInput = '';
let currentResult = '';

function appendToDisplay(value) {
    currentInput += value;
    document.getElementById('display').value = currentInput;
}

function clearDisplay() {
    currentInput ='';
    currentReult ='';
    document.getElementById('display').value = '';
}

function calculate() {
   try {
       currentResult = eval(currentInput);
       document.getElementById('display').value = currentResult;
       currentInput = currentResult.toString();
   } catch (error) {
       document.getElementById('display').value = "Syntax ERROR";
       currentInput = '';
   }
}


function deleteLastCharacter(){
    currentInput = currentInput.slice(0, -1);
    document.getElementById('display').value = currentInput;
}