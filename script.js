function appendToResult(value) {
    document.getElementById('result').value += value;
}

function removeLast() {
    const resultField = document.getElementById('result');
    resultField.value = resultField.value.slice(0, -1);
}

function clearResult() {
    document.getElementById('result').value = '';
}

function calculateResult() {
    const resultField = document.getElementById('result');
    try {
        const expression = resultField.value.replace(/%/g, '/100');
        const result = eval(expression);
        resultField.value = result.toFixed(1); 
    } catch (error) {
        resultField.value = 'Ошибка';
    }
}