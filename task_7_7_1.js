// Задание 7.7.1 из "Модуль 7. Функции и объекты"

function printInfo() {
  console.log(`Name: ${this.name}, Age: ${this.age}`);
}

const person = { name: "Настя", age: 23 };

printInfo.call(person);






