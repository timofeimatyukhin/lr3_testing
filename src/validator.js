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
     * //todo реализовать полный regex с проверкой домена
     * @param {string} email
     * @returns {boolean}
     */
    validateEmail(email) {
        if (typeof email !== 'string' || email.trim() === '') return false;
        const parts = email.split('@');
        if (parts.length !== 2) return false;
        return parts[1].length > 0;
    }
}

if (typeof module !== 'undefined') module.exports = Validator;
