// Задание 7.7.4 из "Модуль 7. Функции и объекты"

const person = { name: "Настя", age: 23 };

function setFullName(fullName) {
  this.fullName = fullName;
}

const setPersonFullName = setFullName.bind(person);
setPersonFullName("John Smith");

console.log(person.fullName); 

