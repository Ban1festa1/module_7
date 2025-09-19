// Задание 7.7.5 из "Модуль 7. Функции и объекты"

function uniqueSorted(nums) {
  return [...new Set(nums)].sort((a, b) => a - b);
}

console.log(uniqueSorted([5, 1, 3, 3, 2, 5, 4]));
