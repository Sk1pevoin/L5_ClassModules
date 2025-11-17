export class Student {
  // Приватные поля (условно-приватные с использованием #)
  #name;
  #course;
  #isActive;
  
  constructor(name = "Неизвестный студент", course = 1, isActive = true) {
      this.#name = name;
      this.#course = course;
      this.#isActive = isActive;
  }
  
  // Геттеры
  get name() {
      return this.#name;
  }
  
  get course() {
      return this.#course;
  }
  
  get isActive() {
      return this.#isActive;
  }
  
  // Сеттеры
  set name(newName) {
      if (typeof newName === 'string' && newName.length > 0) {
          this.#name = newName;
      } else {
          console.error('Имя должно быть непустой строкой');
      }
  }
  
  set course(courseNumber) {
      if (typeof courseNumber === 'number' && courseNumber >= 1 && courseNumber <= 6) {
          this.#course = courseNumber;
      } else {
          console.error('Курс должен быть числом от 1 до 6');
      }
  }
  
  set isActive(status) {
      if (typeof status === 'boolean') {
          this.#isActive = status;
      } else {
          console.error('Статус активности должен быть boolean');
      }
  }
  
  // Публичные методы
  show() {
      console.log('=== Информация о студенте ===');
      console.log(`Имя: ${this.#name}`);
      console.log(`Курс: ${this.#course}`);
      console.log(`Активен: ${this.#isActive ? 'Да' : 'Нет'}`);
      console.log('============================');
  }
  
  delete() {
      // Эмулируем удаление объекта
      Object.keys(this).forEach(key => {
          delete this[key];
      });
      console.log('Студент удален');
  }
  
  copy() {
      return this;
  }
  
  // Приватный метод
  #transferToNextCourse() {
      if (this.#course < 6) {
          this.#course += 1;
          console.log(`Студент ${this.#name} переведен на ${this.#course} курс`);
      } else {
          console.log(`Студент ${this.#name} завершил обучение`);
      }
  }
  
  // Публичный метод для доступа к приватному (для демонстрации)
  requestTransfer() {
      this.#transferToNextCourse();
  }
  
  // Статичный метод
  static clone(original) {
      return new Student(original.#name, original.#course, original.#isActive);
  }
}