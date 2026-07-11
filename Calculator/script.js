let display = document.getElementById('display');
let currentValue = '';
let operator = '';
let firstNumber = ''

function appendValue(value){
    if(currentValue == ''){
        currentValue = value;
    }else{
        currentValue += value;
    }
    displayValue();
}

function displayValue(){
    display.value = currentValue;
}

function setOperator(op){
    if (currentValue === '' && firstNumber === '') return;
    firstNumber = currentValue;
    operator = op;
    currentValue = ''
}

function percentage(){
    if (currentValue === '' && firstNumber === '') return;
    currentValue = (parseFloat(currentValue) / 100).toString();
    displayValue();
}

function inverse(){
    if (currentValue === '' && firstNumber === '') return;
    currentValue = (parseFloat(currentValue) * -1).toString();
    displayValue();
}

function deleteLast(){
    currentValue = currentValue.slice(0,-1);
    displayValue();
}

function reset(){
    currentValue = '';
    operator = '';
    firstNumber = '';
    displayValue();
}

function calculate(){
    if(firstNumber === '' || currentValue === '' || operator === '') return

    let result;
    switch (operator) {
        case '+':
            result = parseFloat(firstNumber) + parseFloat(currentValue)
            break;
        case '-':
            result = parseFloat(firstNumber) - parseFloat(currentValue) 
            break;
        case '*':
            result = parseFloat(firstNumber) * parseFloat(currentValue) 
            break;
        case '/':
            result = parseFloat(firstNumber) / parseFloat(currentValue) 
            if (currentValue === '0') {
                display.value = 'Error';
                currentValue = '';
            }
            break;
        default:
            break;
    }
    currentValue = result.toString()
    displayValue();
}