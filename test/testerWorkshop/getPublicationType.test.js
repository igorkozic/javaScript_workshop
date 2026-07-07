const { expect } = require('chai');
const utils = require('../../app/utils');

describe('getPublicationType', () => {

    it('getPublicationType returns Manual publish for timestamp in seconds older than one hour', () => {
        const input = Math.floor(Date.now() / 1000) - (60 * 60 + 1);
        const result = utils.getPublicationType(input);
        expect(result).to.equal('Manual publish.');
    });

    it('getPublicationType returns Automated publish for timestamp in seconds within one hour', () => {
        const input = Math.floor(Date.now() / 1000) - (60 * 60 - 1);
        const result = utils.getPublicationType(input);
        expect(result).to.equal('Automated publish.');
    });

    it('getPublicationType returns Manual publish for timestamp in milliseconds older than one hour', () => {
        const input = Date.now() - (60 * 60 * 1000 + 1);
        const result = utils.getPublicationType(input);
        expect(result).to.equal('Manual publish.');
    });

    it('getPublicationType returns Automated publish for timestamp in milliseconds within one hour', () => {
        const input = Date.now() - (60 * 60 * 1000 - 1);
        const result = utils.getPublicationType(input);
        expect(result).to.equal('Automated publish.');
    });

    it('getPublicationType returns "Automated publish." for invalid timestamps', () => {
        const inputs = [
            'abc',
            'not-a-timestamp',
            {},
            '123abc'
        ];

        inputs.forEach(input => {
            const result = utils.getPublicationType(input);
            expect(result).to.equal('Automated publish.');
        });
    });

});
