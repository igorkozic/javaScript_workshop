const { sendEmailNotification } = require('@builder');
const {
  CONSTANTS: { EMAIL_TO },
  CONSTANTS,
} = require('./constants');

/**
 *
 * Returns an error response object and attempts to log.info the status code and error message
 *
 * @param {number} statusCode the error status code.
 *        e.g. 400
 * @param {string} message the error message.
 *        e.g. 'missing xyz parameter'
 * @param {*} [logger] an optional logger instance object with an `info` method
 *        e.g. `new require('@testproduct/sdk').Core.Logger('name')`
 *
 * @returns {object} the error object, ready to be returned from the action main's function.
 *
 */
function errorResponse(statusCode, message, logger) {
  if (logger && typeof logger.info === 'function' && !message.includes('is not an overlay path')) {
    logger.info(`${statusCode}: ${message}`);
  }

  return {
    error: {
      statusCode,
      body: {
        error: message,
      },
    },
  };
}

/**
 * Checks if the given path starts with any of the overlay paths.
 * @param {Object} params - The parameters object.
 * @param {string} params.__ow_path - The path to check.
 * @returns {boolean} - Returns true if the path starts with any of the overlay paths, otherwise returns false.
 */
function checkOverlayPaths(path, overlayPaths) {
  if (overlayPaths.length > 0) {
    const overlayPath = overlayPaths.find((overlayPath) => path.startsWith(overlayPath));
    if (overlayPath) {
      return true;
    }
  }

  return false;
}

/**
 * Transforms a string by converting it to lowercase, removing leading and trailing whitespace,
 * replacing spaces with hyphens, and removing any non-alphanumeric characters.
 *
 * @param {string} string - The string to be transformed.
 * @returns {string} The transformed string.
 */
function transformString(string) {
  if (!string) {
    return '';
  }

  return string
    .toLowerCase()
    .trim()
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\u00A0/g, '')
    .replace(/\s+/g, '-')
    .replace(/-{2,}/g, '-');
}

// finds and returns the category id where group === 'EXTERN'
function getExtCategory(categories) {
  for (const category of categories || []) {
    if (category.group === 'EXTERN') {
      return category.id;
    }
  }

  return '';
}

/**
 *
 * @param path full product path
 * @returns {string} path without domain
 */
function handletestPath(path) {
  try {
    const urlObj = new URL(path);
    const hostname = urlObj.hostname.toLowerCase();
    if (hostname === 'www.test.com' || hostname === 'www.test.cn') {
      return path?.replace(/^https?:\/\/[^/]+/, '');
    }
  } catch {
    /* empty */
  }

  return path;
}

function getEnvironment(path) {
  if (!path) {
    return 'UNKNOWN';
  }
  if (path.includes('/develop')) {
    return 'DEV';
  } else if (path.includes('/qa')) {
    return 'QA';
  } else if (path.includes('/stage')) {
    return 'STAGE';
  } else if (path.includes('/prod')) {
    return 'PROD';
  } else {
    return 'UNKNOWN';
  }
}

/**
 * Determines if the publication was manual or automated based on the timestamp.
 *
 * @param {string} timestamp - The timestamp from the webhook header.
 * @returns {string} - Returns 'Manual' if the publication was manual, otherwise 'Automated'.
 */
function getPublicationType(timestamp) {
  const currentTime = Date.now();
  let givenTime;
  // Check if the timestamp is in seconds and convert it to milliseconds
  if (timestamp.toString().length === 10) {
    givenTime = new Date(Number(timestamp) * 1000).getTime(); // Convert seconds to milliseconds
  } else {
    givenTime = new Date(Number(timestamp)).getTime(); // Handle if it's already in milliseconds
  }
  const oneHourInMillis = 60 * 60 * 1000; // 1 hour in milliseconds
  
  return currentTime - givenTime > oneHourInMillis ? 'Manual publish.' : 'Automated publish.';
}

const getWebhookSendEmailFunc =
  (params, data, logger) =>
  async ({ subject = 'PDP Webhook Failed', message }) => {
    let messageResult = `${message}\n\n`;
    messageResult += `Coords: ${data.api.test.global.projectCoords} / ${data.api.test.china.projectCoords}\n`;
    messageResult += `Environment: ${data.environment}\n`;
    messageResult += `Product: ${data.product.technicalName}\n`;
    messageResult += `Product Path: ${data.product.path}\n`;
    messageResult += `Publication type: ${data.publicationNote}`;

    if (['DEV', 'QA'].includes(data.environment)) {
      logger.info(`Skipping email notification for environment: ${data.environment}`);
      logger.debug(`email message: ${messageResult}`);

      return;
    }

    return await sendEmailNotification({
      params,
      logger,
      subject,
      emailTo: EMAIL_TO,
      message: messageResult,
    });
  };

const getProductPath = ({ countryCode, technicalName }) => {
  if (countryCode) {
    return `/${countryCode}${CONSTANTS.CHUNKS_BASE_PATH}/${technicalName}`;
  }
  //it_it
  //it-it
  //zh_cn
  //zh_zh

  // www.test.com/it/chunks/000
  // www.test.com/chunks/000
  return `${CONSTANTS.CHUNKS_BASE_PATH}/${technicalName}`;
};

const getWebhookProcessData = async (params, eventData, logger) => {
  const data = {
    api: {
      p2w: {},
      test: {},
    },
    event: {},
    product: {},
    job: {},
  };

  try {
    const { P2W_BASE_URL, PROJECT_GLOBAL_COORDS, PROJECT_CHINA_COORDS, ADMIN_GLOBAL_TOKEN, ADMIN_CHINA_TOKEN } = params;

    data.api.p2w.fetchProductUrl = `${P2W_BASE_URL}/v3/products`;

    data.api.test.instance = 'global';
    data.api.test.global = {
      token: ADMIN_GLOBAL_TOKEN,
      projectCoords: PROJECT_GLOBAL_COORDS,
    };
    data.api.test.china = {
      token: ADMIN_CHINA_TOKEN,
      projectCoords: PROJECT_CHINA_COORDS,
    };

    data.event.type = eventData.ceType;
    data.event.isUnPublished = data.event.type?.includes('product.unpublished');
    data.event.isPublished = data.event.type?.includes('product.published');
    data.event.isUpdated = data.event.type?.includes('product.updated');

    data.environment = getEnvironment(PROJECT_GLOBAL_COORDS);
    // Determine if the publication was manual or automated
    data.publicationNote = eventData.timestamp && getPublicationType(eventData.timestamp);

    data.product.technicalName = eventData.technicalName;
    data.product.path = getProductPath({ technicalName: eventData.technicalName });
  } catch (error) {
    logger.error('Error in getProcessData:', error);
  }

  return data;
};

module.exports = {
  errorResponse,
  checkOverlayPaths,
  getExtCategory,
  handletestPath,
  getEnvironment,
  getPublicationType,
  transformString,
  getWebhookSendEmailFunc,
  getWebhookProcessData,
  getProductPath,
};