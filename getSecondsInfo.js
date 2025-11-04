import { ONE_SECOND } from './constants.js';

function getSecondsInfo (seconds) {
  if (!seconds) return undefined;

  return ONE_SECOND * seconds; 
};

export { getSecondsInfo };