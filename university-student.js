import { Student } from './student.js';

export class UniversityStudent extends Student {
    #specialty;
    
    constructor(name = "Неизвестный студент", course = 1, isActive = true, specialty = "Общая") {
        super(name, course, isActive);
        this.#specialty = specialty;
    }
    
    // Новый геттер для specialty
    get specialty() {
        return this.#specialty;
    }
    
    // Новый сеттер для specialty
    set specialty(newSpecialty) {
        if (typeof newSpecialty === 'string' && newSpecialty.length > 0) {
            this.#specialty = newSpecialty;
        } else {
            console.error('Специальность должна быть непустой строкой');
        }
    }
    
    // Перезаписанный метод show
    show() {
        console.log('=== Информация о университетском студенте ===');
        console.log(`Имя: ${this.name}`);
        console.log(`Курс: ${this.course}`);
        console.log(`Активен: ${this.isActive ? 'Да' : 'Нет'}`);
        console.log(`Специальность: ${this.#specialty}`);
        console.log('============================================');
    }
    
    // Перезаписанный метод copy
    copy() {
        return new UniversityStudent(this.name, this.course, this.isActive, this.#specialty);
    }
    
    // Перезаписанный статичный метод clone
    static clone(original) {
        return new UniversityStudent(original.name, original.course, original.isActive, original.specialty);
    }
    
    // Приватный метод #transferToNextCourse удален в дочернем классе
    // Вместо него можно добавить новый метод
    changeSpecialty(newSpecialty) {
        this.#specialty = newSpecialty;
        console.log(`Студент ${this.name} переведен на специальность: ${newSpecialty}`);
    }
}