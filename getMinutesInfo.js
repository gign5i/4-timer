import { SECONDS_IN_MINUTE } from './constants.js';

function getMinutesInfo (minutes) {
  if (!minutes) return undefined;

  return SECONDS_IN_MINUTE * minutes;
};

export { getMinutesInfo };