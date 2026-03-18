const Validator = require('../src/validator');

test('Validator_ClassCreation_ReturnsInstance', () => {
    const validator = new Validator();
    expect(validator).not.toBeNull();
});
