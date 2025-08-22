let display = document.getElementById('display');
let current = '';
let operator = '';
let operand = null;
let resetNext = false;

function inputValue(val) {
  if (resetNext && /[0-9.]/.test(val)) {
    current = '';
    resetNext = false;
  }
  if (val === '.' && current.includes('.')) return;
  if (current.length > 15) return;
  current += val;
  display.textContent = current;
}

function clearDisplay() {
  current = '';
  operator = '';
  operand = null;
  display.textContent = '0';
  resetNext = false;
}

function toggleSign() {
  if (!current) return;
  if (current.startsWith('-')) {
    current = current.slice(1);
  } else {
    current = '-' + current;
  }
  display.textContent = current;
}

function calculateResult() {
  try {
    let exp = current.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-');
    // Direct eval but handle % last (as in Apple)
    if (current.includes('%')) {
      exp = exp.replace(/([0-9.]+)%/g, (m, p1) => String(Number(p1)/100));
    }
    let result = eval(exp);
    result = Math.round(result * 1000000000) / 1000000000;
    display.textContent = result;
    current = result.toString();
    resetNext = true;
  } catch {
    display.textContent = 'Error';
    resetNext = true;
  }
}