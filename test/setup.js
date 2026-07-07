const Module = require('module');
const originalLoad = Module._load;

Module._load = function(request, parent, isMain) {
  if (request === '@builder') {
    return {
      sendEmailNotification: async () => {},
    };
  }

  if (request === './constants') {
    return {
      CONSTANTS: {
        EMAIL_TO: 'test@example.com',
        CHUNKS_BASE_PATH: '/chunks',
      },
    };
  }

  return originalLoad(request, parent, isMain);
};
