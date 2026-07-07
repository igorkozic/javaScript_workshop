const { expect } = require('chai');
const utils = require('../../app/utils');

describe('handletestPath', () => {

    it('handletestPath returns path without domain for www.test.com', () => {
        const input = 'https://www.test.com/develop/path/to/resource';
        const result = utils.handletestPath(input);
        expect(result).to.equal('/develop/path/to/resource');
    });

    it('handletestPath returns path without domain for www.test.cn', () => {
        const input = 'https://www.test.cn/qa/path/to/resource';
        const result = utils.handletestPath(input);
        expect(result).to.equal('/qa/path/to/resource');
    });

    it('handletestPath returns original path for other domains', () => {
        const input = 'https://www.example.com/prod/path/to/resource';
        const result = utils.handletestPath(input);
        expect(result).to.equal(input);
    });

    it('handletestPath returns original path for invalid URLs', () => {
        const input = 'invalid-url';
        const result = utils.handletestPath(input);
        expect(result).to.equal(input);
    });

});
