/* jshint esversion: 6 */


console.log("\nЗАДАЧА 1: ПРИВЕТСТВИЕ");
const studentName = "недосяя";
console.log(`よろしくね！,ジャバスクリプト! Меня зовут ${studentName}. я люблю слушать вокалоид-музыку, в частности フユウ.`);


console.log("\nЗАДАЧА 2: ЭКСПЕРИМЕНТЫ С ТИПАМИ ДАННЫХ И TYPEOF"); 
console.log("Тип 42:", typeof 42); 
console.log("Строка + Число ('5' + 5):", '5' + 5, "— тип:", typeof ('5' + 5)); 
console.log("Строка - Число ('5' - 2):", '5' - 2, "— тип:", typeof ('5' - 2)); 
console.log("Явное приведение Number('abc'):", Number('abc'), "— тип:", typeof Number('abc'));


console.log("\nЗАДАЧА 3: РАСЧЕТ ГЕОМЕТРИЧЕСКИХ ФОРМУЛ");
const sideA = 8;
const sideB = 12;
const perimeter = 2 * (sideA + sideB);
const area = sideA * sideB;

console.log(`Прямоугольник со сторонами ${sideA}см и ${sideB}см:`);
console.log(`Периметр = ${perimeter}см`);
console.log(`Площадь = ${area}см²`);


console.log("\nЗАДАЧА 4: РАБОТА СО СПИСКАМИ");
const message = "информационные системы и программирование";
console.log("Исходный текст:", message);
console.log("Длина строки:", message.length);
console.log("В верхнем регистре:", message.toUpperCase());
console.log("Содержит ли слово 'системы':", message.includes("системы"));


console.log("\n ДЕМОНСТРАЦИЯ ОШИБОК");
// ошибки для проверки консоли
// uuu; 
// const block = 1; block = 2;