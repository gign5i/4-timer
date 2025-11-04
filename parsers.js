import { PRE_LAST_ELEMENT, FIRST_ELEMENT } from './constants.js';

function parseLine (line) {
  return line.split(' ').map((element) => getParsedItem(element));
}

function getParsedItem (info) {
  return Number(info.slice(FIRST_ELEMENT, PRE_LAST_ELEMENT));
}

export { getParsedItem, parseLine };