const { expect } = require('chai');
const utils = require('../../app/utils');

describe('errorResponse', () => {
  it('(400, errorMessage)', () => {
    const res = utils.errorResponse(400, 'errorMessage');
    expect(res).to.deep.equal({
      error: {
        statusCode: 400,
        body: { error: 'errorMessage' },
      },
    });
  });

  it('(400, errorMessage, logger)', () => {
    const calls = [];
    const logger = {
      info(message) {
        calls.push(message);
      },
    };
    const res = utils.errorResponse(400, 'errorMessage', logger);
    expect(calls).to.deep.equal(['400: errorMessage']);
    expect(res).to.deep.equal({
      error: {
        statusCode: 400,
        body: { error: 'errorMessage' },
      },
    });
  });

  it('should not log for overlay path errors', () => {
    const calls = [];
    const logger = {
      info(message) {
        calls.push(message);
      },
    };
    utils.errorResponse(400, '/some/path is not an overlay path', logger);
    expect(calls).to.be.empty;
  });
});