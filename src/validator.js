/**
 * Validator — единственная точка входа для валидации пользовательских данных.
 * Каждый метод валидирует одно поле независимо от остальных.
 */
class Validator {
    constructor() {}

    validateName(name) {
        //todo реализовать проверку длины
        if (typeof name !== 'string' || name.trim() === '') return false;
        if (/\d/.test(name)) return false;
        return true;
    }
}

if (typeof module !== 'undefined') module.exports = Validator;
