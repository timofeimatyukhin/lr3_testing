/**
 * Validator — единственная точка входа для валидации пользовательских данных.
 * Каждый метод валидирует одно поле независимо от остальных.
 */
class Validator {
    constructor() {}

    /**
     * Проверяет имя пользователя.
     * Допускаются только буквы (латиница и кириллица), минимум 2 символа.
     * //todo добавить поддержку составных имён через дефис (Анна-Мария)
     * @param {string} name
     * @returns {boolean}
     */
    validateName(name) {
        if (typeof name !== 'string' || name.trim() === '') return false;
        if (name.length < 2) return false;
        return /^[a-zA-Zа-яА-ЯёЁ]+$/.test(name);
    }

    /**
     * Проверяет адрес электронной почты.
     * Формат: локальная-часть@домен, домен должен содержать точку.
     * //todo уточнить допустимые спецсимволы в локальной части (RFC 5321)
     * @param {string} email
     * @returns {boolean}
     */
    validateEmail(email) {
        if (typeof email !== 'string' || email.trim() === '') return false;
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    /**
     * Проверяет номер телефона в формате +7XXXXXXXXXX (11 цифр с +).
     * //todo добавить поддержку форматов с пробелами и скобками
     * @param {string} phone
     * @returns {boolean}
     */
    validatePhone(phone) {
        if (typeof phone !== 'string' || phone.trim() === '') return false;
        return /^\+\d{11}$/.test(phone);
    }

    /**
     * Проверяет возраст пользователя.
     * Допустимый диапазон: от 0 до 120 включительно. Дробные значения не принимаются.
     * //todo уточнить минимальный допустимый возраст для регистрации (GDPR)
     * @param {number} age
     * @returns {boolean}
     */
    validateAge(age) {
        if (typeof age !== 'number' || !Number.isInteger(age)) return false;
        return age >= 0 && age <= 120;
    }

    /**
     * Возвращает массив имён полей, не прошедших валидацию.
     * Пустой массив — все поля корректны.
     * @param {string} name
     * @param {string} email
     * @param {string} phone
     * @param {number} age
     * @returns {string[]}
     */
    getFieldErrors(name, email, phone, age) {
        const checks = [
            { field: 'name',  valid: this.validateName(name) },
            { field: 'email', valid: this.validateEmail(email) },
            { field: 'phone', valid: this.validatePhone(phone) },
            { field: 'age',   valid: this.validateAge(age) }
        ];
        return checks.filter(c => !c.valid).map(c => c.field);
    }

    /**
     * Общая проверка всех полей формы.
     * Возвращает false при первом невалидном поле — порядок: name → email → phone → age.
     * //todo добавить возврат детализированных ошибок по каждому полю
     * @param {string} name
     * @param {string} email
     * @param {string} phone
     * @param {number} age
     * @returns {boolean}
     */
    validateAll(name, email, phone, age) {
        return this.validateName(name) &&
               this.validateEmail(email) &&
               this.validatePhone(phone) &&
               this.validateAge(age);
    }
}

if (typeof module !== 'undefined') module.exports = Validator;
