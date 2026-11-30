import _curryN from './internal/_curryN.js';
/**
 * Splits an array into slices on every occurrence of a value.
 * The predicate is called once per element, in input order.
 *
 * @func
 * @memberOf R
 * @since v0.28.0
 * @category List
 * @sig (a -> Boolean) -> [a] -> [[a]]
 * @param {Function} pred The predicate that determines where the array is split.
 * @param {Array} list The array to be split.
 * @return {Array}
 * @example
 *
 *      R.splitWhenever(R.equals(2), [1, 2, 3, 2, 4, 5, 2, 6, 7]); //=> [[1], [3], [4, 5], [6, 7]]
 */
var splitWhenever = _curryN(2, [], function splitWhenever(pred, list) {
  var acc = [];
  var curr = [];
  for (var i = 0; i < list.length; i += 1) {
    var value = list[i];
    if (!pred(value)) {
      curr.push(value);
    } else if (curr.length > 0) {
      acc.push(curr);
      curr = [];
    }
  }
  if (curr.length > 0) {
    acc.push(curr);
  }
  return acc;
});
export default splitWhenever;
