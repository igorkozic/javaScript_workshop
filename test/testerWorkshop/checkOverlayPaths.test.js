const { expect } = require('chai');
const utils = require('../../app/utils');

describe('checkOverlayPaths', () => {

    it('checkOverlayPaths returns false when overlayPaths is empty', () => {
        const overlayPaths = [];
        const path = '/some/path';
        const result = utils.checkOverlayPaths(path, overlayPaths);
        expect(result).to.be.false;
    });

    it('checkOverlayPaths returns false when path does not start with any overlayPath', () => {
        const overlayPaths = ['/overlay/path1', '/overlay/path2'];
        const path = '/some/other/path';
        const result = utils.checkOverlayPaths(path, overlayPaths);
        expect(result).to.be.false;
    });

    it('checkOverlayPaths returns true when path starts with an overlayPath', () => {
        const overlayPaths = ['/overlay/path1', '/overlay/path2'];
        const path = '/overlay/path1/some/other/path';
        const result = utils.checkOverlayPaths(path, overlayPaths);
        expect(result).to.be.true;
    });

});
