import _curry1 from './internal/_curry1.js';
import empty from './empty.js';
import equals from './equals.js';
import type from './type.js';


/**
 * Returns `true` if the given value is its type's empty value; `false`
 * otherwise. A DOM NodeList is empty if its length is zero.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category Logic
 * @sig a -> Boolean
 * @param {*} x
 * @return {Boolean}
 * @see R.empty, R.isNotEmpty
 * @example
 *
 *      R.isEmpty([1, 2, 3]);           //=> false
 *      R.isEmpty([]);                  //=> true
 *      R.isEmpty('');                  //=> true
 *      R.isEmpty(null);                //=> false
 *      R.isEmpty({});                  //=> true
 *      R.isEmpty({length: 0});         //=> false
 *      R.isEmpty(Uint8Array.from('')); //=> true
 *      R.isEmpty(new Set())            //=> true
 *      R.isEmpty(new Map())            //=> true
 */
var isEmpty = _curry1(function isEmpty(x) {
  if (x == null) {
    return false;
  }
  var emptyValue = empty(x);
  return emptyValue === undefined && type(x) === 'NodeList'
    ? x.length === 0
    : equals(x, emptyValue);
});
export default isEmpty;
