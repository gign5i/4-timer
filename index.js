import { getHoursInfo } from './getHoursInfo.js';
import { getMinutesInfo } from './getMinutesInfo.js';
import { getSecondsInfo } from './getSecondsInfo.js';
import { INPUT_INDEX } from './constants.js';
import { parseLine } from './parsers.js'

const INPUT_INFO = process.argv[INPUT_INDEX];

const PARSED_INFO = parseLine(INPUT_INFO);

const [hours, minutes, seconds] = PARSED_INFO;

const HOURS = getHoursInfo(hours) ?? 0;
const MINUTES = getMinutesInfo(minutes) ?? 0;
const SECONDS = getSecondsInfo(seconds) ?? 0;

const TOTAL = HOURS + MINUTES + SECONDS;

setTimeout(() => { 
  console.log(`Прошло: ${hours} часов, ${minutes} минут и ${seconds} секунд(ы)`) 
}, TOTAL);

