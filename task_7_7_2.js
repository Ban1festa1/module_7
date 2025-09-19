// Задание 7.7.2 из "Модуль 7. Функции и объекты"

function calculate(a, b, operator) {
  switch (operator) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? NaN : a / b;
    default: throw new Error("Неизвестный оператор");
  }
}

const ctx = { a: 2, b: 3, operator: "+" };
const result = calculate.apply(ctx, [2, 3, "+"]);
console.log(result);
