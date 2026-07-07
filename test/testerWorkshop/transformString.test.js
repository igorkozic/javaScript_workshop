const { expect } = require('chai');
const utils = require('../../app/utils');

describe('transformString', () => {

    it('transformString returns empty string when input is null', () => {
        const input = null;
        const result = utils.transformString(input);
        expect(result).to.equal('');
    });

    it('transformString returns empty string when input is undefined', () => {
        const input = undefined;
        const result = utils.transformString(input);
        expect(result).to.equal('');
    });

    it('transformString returns empty string when input is empty', () => {
        const input = '';
        const result = utils.transformString(input);
        expect(result).to.equal('');
    });

    it('transformString returns empty string for falsy string inputs', () => {
        const inputs = [null, undefined, '', 0, false];

        inputs.forEach(input => {
            const result = utils.transformString(input);
            expect(result).to.equal('');
        });
    });

    it('transformString returns lowercase string when input is uppercase', () => {
        const input = 'TEST';
        const result = utils.transformString(input);
        expect(result).to.equal('test');
    });

    it('transformString returns trimmed string when input has leading and trailing whitespace', () => {
        const input = '  test  ';
        const result = utils.transformString(input);
        expect(result).to.equal('test');
    });

    it('transformString returns string with non-alphanumeric characters removed when input contains special characters', () => {
        const input = 'test!@#$%^&*()';
        const result = utils.transformString(input);
        expect(result).to.equal('test');
    });

    it('transformString returns string with non-breaking spaces removed when input contains non-breaking spaces', () => {
        const input = 'test\u00A0string';
        const result = utils.transformString(input);
        expect(result).to.equal('teststring');
    });

    it('transformString returns string with spaces replaced by hyphens when input contains spaces', () => {
        const input = 'test string';
        const result = utils.transformString(input);
        expect(result).to.equal('test-string');
    });

    it('transformString returns string with multiple spaces replaced by a single hyphen when input contains multiple spaces', () => {
        const input = 'test   string';
        const result = utils.transformString(input);
        expect(result).to.equal('test-string');
    });

});
