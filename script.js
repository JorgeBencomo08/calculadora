let firstNumber = '';
let currentOperator = '';
let secondNumber = '';

function suma(a,b){
    return a + b;
}

function resta(a,b){
    return a - b;

}

function multiplicar(a,b){
    return a * b;
}

function dividir(a,b){
    if (b === 0) {
        return "Error: No se puede dividir por cero.";
    }
    return a / b;
}

function operate(operator, a, b) {
    switch (operator) {
        case '+':
            return suma(a, b);
        case '-':
            return resta(a, b);
        case '*':
            return multiplicar(a, b);
        case '/':
            return dividir(a, b);
    }
}

const boton = document.querySelectorAll('.btn');
const display = document.querySelector('.display');
let resultDisplayed = false;

function updateDisplay(value) {
    display.value = value;
}

function clearCalculator() {
    firstNumber = '';
    currentOperator = '';
    secondNumber = '';
    resultDisplayed = false;
    updateDisplay('0');
}

boton.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.getAttribute('data-action');
        const value = button.getAttribute('data-value');

        if (action === 'number') {
            if (resultDisplayed) {
                firstNumber = '';
                currentOperator = '';
                secondNumber = '';
                resultDisplayed = false;
            }

            if (currentOperator === '') {
                firstNumber += value;
                updateDisplay(firstNumber);
            } else {
                secondNumber += value;
                updateDisplay(secondNumber);
            }
            return;
        }

        if (action === 'operator') {
            if (firstNumber === '') return;

            if (secondNumber !== '') {
                firstNumber = String(operate(currentOperator, parseFloat(firstNumber), parseFloat(secondNumber)));
                secondNumber = '';
            }

            currentOperator = value;
            resultDisplayed = false;
            updateDisplay(firstNumber + ' ' + currentOperator);
            return;
        }

        if (action === 'equals') {
            if (firstNumber !== '' && currentOperator !== '' && secondNumber !== '') {
                const result = operate(currentOperator, parseFloat(firstNumber), parseFloat(secondNumber));
                updateDisplay(result);
                firstNumber = String(result);
                currentOperator = '';
                secondNumber = '';
                resultDisplayed = true;
            }
            return;
        }

        if (action === 'clear') {
            clearCalculator();
        }
    });
});
