/**
 * Validator — единственная точка входа для валидации пользовательских данных.
 * Каждый метод валидирует одно поле независимо от остальных.
 */
class Validator {
    constructor() {}

    validateName(name) {
        //todo реализовать проверку длины
        if (typeof name !== 'string' || name.trim() === '') return false;
        return /^[a-zA-Zа-яА-ЯёЁ]+$/.test(name);
    }
}

if (typeof module !== 'undefined') module.exports = Validator;
