import { UniversityStudent } from './university-student.js';

// Создаем массив из 2 экземпляров класса с разными значениями
const students = [
    new UniversityStudent("Алексей Козлов", 2, true, "Информатика"),
    new UniversityStudent("Елена Новикова", 3, true, "Физика")
];

// Вызываем метод show для обоих экземпляров
console.log('Демонстрация работы со студентами:');
students.forEach((student, index) => {
    console.log(`\nСтудент ${index + 1}:`);
    student.show();
});

// Демонстрация работы геттеров и сеттеров
console.log('\n=== Демонстрация геттеров и сеттеров ===');
const student1 = students[0];
console.log('Имя студента (геттер):', student1.name);
student1.name = "Алексей Иванов"; // сеттер
console.log('Новое имя студента:', student1.name);

console.log('Специальность (геттер):', student1.specialty);
student1.specialty = "Программирование"; // сеттер
console.log('Новая специальность:', student1.specialty);

// Демонстрация метода copy
console.log('\n=== Демонстрация метода copy ===');
const studentCopy = student1.copy();
console.log('Оригинал и копия (===):', student1 === studentCopy);
studentCopy.show();

// Демонстрация статичного метода clone
console.log('\n=== Демонстрация статичного метода clone ===');
const clonedStudent = UniversityStudent.clone(student1);
console.log('Оригинал и клон (===):', student1 === clonedStudent);
clonedStudent.show();

// Демонстрация смены специальности
console.log('\n=== Демонстрация смены специальности ===');
student1.changeSpecialty("Искусственный интеллект");

// Финальный показ
console.log('\n=== Финальная информация о студентах ===');
students.forEach((student, index) => {
    console.log(`\nСтудент ${index + 1} (после изменений):`);
    student.show();
});