// Calculator logic
const displayEl = document.getElementById('display');
const keys = document.querySelector('.keys');
let expr = '';

function updateDisplay() {
  displayEl.textContent = expr === '' ? '0' : expr;
}

function safeEvaluate(s) {
  // allow only digits, operators, parentheses, decimal point, whitespace
  if (!/^[0-9+\-*/().%\s]*$/.test(s)) throw new Error('Invalid characters');
  // Prevent consecutive operator abuses (basic check)
  if (/([+\-*/%.]{2,})/.test(s)) throw new Error('Invalid syntax');
  // Use Function to evaluate safely after validation
  // eslint-disable-next-line no-new-func
  return Function('return (' + s + ')')();
}

keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const val = btn.dataset.value;
  const action = btn.dataset.action;

  if (action === 'clear') {
    expr = '';
    updateDisplay();
    return;
  }

  if (action === 'del') {
    expr = expr.slice(0, -1);
    updateDisplay();
    return;
  }

  if (action === 'equals') {
    try {
      const result = safeEvaluate(expr || '0');
      expr = String(result);
    } catch (err) {
      expr = 'Error';
    }
    updateDisplay();
    return;
  }

  // value button
  if (val != null) {
    if (expr === 'Error') expr = '';
    expr += val;
    updateDisplay();
  }
});

// keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.querySelector('button[data-action="equals"]').click();
    return;
  }
  if (e.key === 'Backspace') {
    document.querySelector('button[data-action="del"]').click();
    return;
  }
  if (e.key === 'Escape') {
    document.querySelector('button[data-action="clear"]').click();
    return;
  }
  // allow digits and operators
  if (/^[0-9+\-*/().%]$/.test(e.key)) {
    const btn = document.querySelector(`button[data-value="${e.key}"]`);
    if (btn) btn.click();
  }
});

updateDisplay();
