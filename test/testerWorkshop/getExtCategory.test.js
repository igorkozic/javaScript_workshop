const { expect } = require('chai');
const utils = require('../../app/utils');

describe('getExtCategory', () => {

    it('getExtCategory returns empty string when categories is null or undefined', () => {
        const inputs = [null, undefined];

        inputs.forEach(input => {
            const result = utils.getExtCategory(input);
            expect(result).to.equal('');
        });
    });

    it('getExtCategory returns empty string when categories is empty', () => {
        const input = [[]];
        const result = utils.getExtCategory(input);
        expect(result).to.equal('');
    });

    it('getExtCategory returns empty string when no EXTERN category exists', () => {
        const input = [
            { id: '1', group: 'INTERN' },
            { id: '2', group: 'LOCAL' }
        ];
        const result = utils.getExtCategory(input);
        expect(result).to.equal('');
    });

    it('getExtCategory returns EXTERN category id when present', () => {
        const input = [
            { id: '1', group: 'INTERN' },
            { id: '42', group: 'EXTERN' },
            { id: '3', group: 'LOCAL' }
        ];
        const result = utils.getExtCategory(input);
        expect(result).to.equal('42');
    });

    it('getExtCategory returns the first EXTERN category id when multiple exist', () => {
        const input = [
            { id: '1', group: 'EXTERN' },
            { id: '2', group: 'EXTERN' },
            { id: '3', group: 'LOCAL' }
        ];
        const result = utils.getExtCategory(input);
        expect(result).to.equal('1');
    });

    it('getExtCategory returns empty string when categories is extern in lowercase', () => {
        const input = [
            { id: '1', group: 'extern' },
            { id: '2', group: 'INTERN' }
        ];
        const result = utils.getExtCategory(input);
        expect(result).to.equal('');
    });

});
