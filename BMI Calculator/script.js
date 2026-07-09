const bmiValue = document.getElementById('bmi-value');
const calculateButton = document.getElementById('calculate-btn');

function calculateBMI() {
    const heightInput = document.getElementById('height').value;
    const weightInput = document.getElementById('weight').value;
    
    // Check if inputs are empty
    if (!heightInput || !weightInput) {
        bmiValue.textContent = 'Please enter both height and weight.';
        bmiValue.style.color = 'red';
        return;
    }
    
    // Convert to numbers
    const height = Number(heightInput);
    const weight = Number(weightInput);
    
    // Check if inputs are valid numbers
    if (isNaN(height) || isNaN(weight)) {
        bmiValue.textContent = 'Please enter valid numbers.';
        bmiValue.style.color = 'red';
        return;
    }
    
    // Check if values are positive
    if (height <= 0 || weight <= 0) {   
        bmiValue.textContent = 'Height and weight must be positive numbers.';
        bmiValue.style.color = 'red';
        return;
    }
    
    // Calculate BMI
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    // Display result
    bmiValue.textContent = `Your BMI is: ${bmi.toFixed(2)}`;
    bmiValue.style.color = 'black';
}

calculateButton.addEventListener('click', calculateBMI);