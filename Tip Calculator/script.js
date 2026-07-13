const calcBtn = document.querySelector('.calc-btn');
const tipAmount = document.querySelector('#tip-amount');
const percentageBtns = document.querySelectorAll('.percentage-btn');
const totalAmount = document.querySelector('#total-calc');
const minusBtn = document.querySelector('#minus-btn');
const addBtn = document.querySelector('#add-btn');
const customBtn = document.querySelector('#custom-btn')
const customInput = document.querySelector('#custom-input');
let numberOfPeople = document.querySelector('#number-of-people');

let selectedPercentage = 0;

percentageBtns.forEach((button) => {
    button.addEventListener('click', () => {
        selectedPercentage = parseInt(button.textContent.replace('%', ''));
        percentageBtns.forEach(btn => btn.classList.remove('active'))
        button.classList.add('active')
    });
});

customBtn.addEventListener('click', () => {
    customBtn.style.display = 'none';
    customInput.style.display = 'block';
    customInput.focus();
});

customInput.addEventListener('input', () => {
    selectedPercentage = parseInt(customInput.value, 10);
});

function calculateTip(){
    const billAmount = document.querySelector('#bill-amount').value;
    let tipCalc = billAmount * selectedPercentage/100
    tipAmount.textContent = tipCalc;

    totalCalc = parseFloat(billAmount) + tipCalc;
    totalAmount.textContent = totalCalc;
}

minusBtn.addEventListener('click', () => {
    let value = parseInt(numberOfPeople.value, 10);

    if (value > 1) {
        numberOfPeople.value = value - 1;
    }
});

addBtn.addEventListener('click', () => {
    let value = parseInt(numberOfPeople.value, 10);

    numberOfPeople.value = value + 1;
});

calcBtn.addEventListener('click', calculateTip);