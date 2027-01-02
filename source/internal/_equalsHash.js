import _isPlaceholder from './_isPlaceholder.js';
import keys from '../keys.js';


var toString = Object.prototype.toString;
var MAX_NESTED_KEYS = 20;
var MAX_LENGTH = 100;
var MAX_DEPTH = 3;

function hashString(string) {
  var hash = 0;
  for (var idx = Math.max(0, string.length - MAX_LENGTH); idx < string.length; idx += 1) {
    hash = (hash ^ string.charCodeAt(idx)) * 65599 | 0;
  }
  // without this, sums of similar hashes are often equal
  return hash ^ hash >>> 15;
}

/**
 * Returns the same number for all values that are equal by `R.equals`. Values
 * that are not equal can have the same number too, for example if they only
 * differ below `depth`.
 *
 * @private
 * @param {*} x
 * @param {Number} [depth=3] The number of levels to read.
 * @return {Number}
 */
export default function _equalsHash(x, depth) {
  depth = depth === undefined ? MAX_DEPTH : depth;

  if (x === null || typeof x !== 'object' && typeof x !== 'function') {
    // the decimal string of a large bigint is slow
    return hashString(typeof x === 'bigint' ? x.toString(32) : String(x));
  }
  if (typeof x['fantasy-land/equals'] === 'function' || typeof x.equals === 'function') {
    return 0;
  }

  var type = toString.call(x);
  if (type === '[object Date]' && typeof x.valueOf === 'function') {
    var time = x.valueOf();
    return typeof time === 'number' ? time | 0 : 0;
  }
  if (type !== '[object Array]' && type !== '[object Object]' || _isPlaceholder(x)) {
    return hashString(type);
  }

  var names = keys(x);
  var hash = names.length;
  if (depth === 0 || depth < MAX_DEPTH && hash > MAX_NESTED_KEYS) {
    return hash;
  }
  for (var idx = 0; idx < names.length; idx += 1) {
    // a sum does not depend on the order of the keys
    hash = hash + hashString(names[idx] + _equalsHash(x[names[idx]], depth - 1)) | 0;
  }
  return hash;
}
