const resultBox = document.getElementById('result');

function appendValue(value) {
  if (resultBox.value === '0' || resultBox.value === 'Error') {
    resultBox.value = value;
  } else {
    resultBox.value += value;
  }
}

function clearDisplay() {
  resultBox.value = '';
}

function calculate() {
  try {
    const result = eval(resultBox.value);
    resultBox.value = result;
  } catch (error) {
    resultBox.value = 'Error';
  }
}
