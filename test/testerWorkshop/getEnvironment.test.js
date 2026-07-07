const { expect } = require('chai');
const utils = require('../../app/utils');

describe('getEnvironment', () => {

    it('getEnvironment returns UNKNOWN for undefined path', () => {
        const inputs = [undefined, null, ''];

        inputs.forEach(input => {
            const result = utils.getEnvironment(input);
            expect(result).to.equal('UNKNOWN');
        });
    });

    it('getEnvironment returns DEV for path containing /develop', () => {
        const input = '/some/path/develop';
        const result = utils.getEnvironment(input);
        expect(result).to.equal('DEV');
    });

    it('getEnvironment returns QA for path containing /qa', () => {
        const input = '/some/path/qa';
        const result = utils.getEnvironment(input);
        expect(result).to.equal('QA');
    });

    it('getEnvironment returns STAGE for path containing /stage', () => {
        const input = '/some/path/stage';
        const result = utils.getEnvironment(input);
        expect(result).to.equal('STAGE');
    });

    it('getEnvironment returns PROD for path containing /prod', () => {
        const input = '/some/path/prod';
        const result = utils.getEnvironment(input);
        expect(result).to.equal('PROD');
    });

    it('getEnvironment returns UNKNOWN for path not containing any known environment', () => {
        const input = '/some/path/unknown';
        const result = utils.getEnvironment(input);
        expect(result).to.equal('UNKNOWN');
    });

});