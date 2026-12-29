import _isArrayLike from './_isArrayLike.js';


/**
 * `_makeFlat` is a helper function that returns a one-level or fully recursive
 * function based on the flag passed in.
 *
 * @private
 */
export default function _makeFlat(recursive) {
  function flattenInto(list, result) {
    var value, jlen, j;
    var idx = 0;
    var ilen = list.length;

    while (idx < ilen) {
      if (_isArrayLike(list[idx])) {
        if (recursive) {
          flattenInto(list[idx], result);
        } else {
          value = list[idx];
          j = 0;
          jlen = value.length;
          while (j < jlen) {
            result[result.length] = value[j];
            j += 1;
          }
        }
      } else {
        result[result.length] = list[idx];
      }
      idx += 1;
    }
    return result;
  }

  return function flatt(list) {
    return flattenInto(list, []);
  };
}
