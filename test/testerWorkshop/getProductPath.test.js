const { expect } = require('chai');
const utils = require('../../app/utils');

describe('getProductPath', () => {

    it('getProductPath returns path without country code if country code is not present', () => {
        const inputs = [undefined, null, "", false, 0];

        inputs.forEach(input => {
            const result = utils.getProductPath({
                countryCode: input,
                technicalName: '000'
            });
            expect(result).to.equal('/chunks/000');
        });
    });

    it('getProductPath returns path with country code if country code is present', () => {
        const input = 'cro';
        const result = utils.getProductPath({
            countryCode: input,
            technicalName: '000'
        });

        expect(result).to.equal('/cro/chunks/000');
    });

});
