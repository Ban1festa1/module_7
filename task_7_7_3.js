// Задание 7.7.3 из "Модуль 7. Функции и объекты"

const users = [
  { name: "Аня", age: 17 },
  { name: "Олег", age: 18 },
  { name: "Настя", age: 23 },
];

const adults = users.filter(u => u.age >= 18);
const names  = adults.map(u => u.name);

console.log(adults); 
console.log(names); 

