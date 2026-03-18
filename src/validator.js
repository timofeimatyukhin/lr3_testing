/**
 * Validator — единственная точка входа для валидации пользовательских данных.
 * Каждый метод валидирует одно поле независимо от остальных.
 */
class Validator {
    constructor() {}

    validateName(name) {
        //todo реализовать validateName полностью
        return true;
    }
}

if (typeof module !== 'undefined') module.exports = Validator;
