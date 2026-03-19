const Validator = require('../src/validator');

test('Validator_ClassCreation_ReturnsInstance', () => {
    const validator = new Validator();
    expect(validator).not.toBeNull();
});

test('validateName_ValidName_ReturnsTrue', () => {
    const validator = new Validator();
    expect(validator.validateName('Alice')).toBe(true);
});

test('validateName_EmptyString_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateName('')).toBe(false);
});

test('validateName_Digits_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateName('12345')).toBe(false);
});

test('validateName_SingleChar_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateName('A')).toBe(false);
});

test('validateEmail_ValidEmail_ReturnsTrue', () => {
    const validator = new Validator();
    expect(validator.validateEmail('user@example.com')).toBe(true);
});

test('validateEmail_WithoutAt_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateEmail('userexample.com')).toBe(false);
});

test('validateEmail_WithoutDomain_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateEmail('user@')).toBe(false);
});

test('validatePhone_ValidPhone_ReturnsTrue', () => {
    const validator = new Validator();
    expect(validator.validatePhone('+79001234567')).toBe(true);
});

test('validatePhone_TooShort_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validatePhone('+7900')).toBe(false);
});

test('validateAge_ValidAge_ReturnsTrue', () => {
    const validator = new Validator();
    expect(validator.validateAge(25)).toBe(true);
});

test('validateAge_NegativeAge_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateAge(-1)).toBe(false);
});

test('validateAge_FloatAge_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateAge(20.5)).toBe(false);
});

test('validateAge_AboveMax_ReturnsFalse', () => {
    const validator = new Validator();
    expect(validator.validateAge(121)).toBe(false);
});

test('validateAll_AllValidFields_ReturnsTrue', () => {
    const validator = new Validator();
    expect(validator.validateAll('Alice', 'alice@example.com', '+79001234567', 25)).toBe(true);
});

test('getFieldErrors_InvalidName_ReturnsNameInArray', () => {
    const validator = new Validator();
    expect(validator.getFieldErrors('A', 'alice@example.com', '+79001234567', 25)).toContain('name');
});
