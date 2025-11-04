import { SECONDS_IN_MINUTE, COUNT_OF_MINUTES } from './constants.js';

function getHoursInfo (hours) {
 if (!hours) return undefined;

 return SECONDS_IN_MINUTE * COUNT_OF_MINUTES * hours; 
};

export { getHoursInfo };