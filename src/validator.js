/**
 * Validator — единственная точка входа для валидации пользовательских данных.
 * Каждый метод валидирует одно поле независимо от остальных.
 */
class Validator {
    constructor() {}

    validateName(name) {
        //todo реализовать проверку символов и длины
        const isProvided = name !== undefined && name !== null;
        return isProvided;
    }
}

if (typeof module !== 'undefined') module.exports = Validator;
