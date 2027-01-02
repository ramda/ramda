import _curry3 from './internal/_curry3.js';
import adjust from './adjust.js';
import always from './always.js';


/**
 * Returns a new copy of the array with the element at the provided index
 * replaced with the given value.
 *
 * When `idx < -list.length || idx >= list.length`, the original list is returned.
 *
 * Negative indices count from the end of the list: `-1` is the last element.
 * If `R.findIndex` returns `-1` because no element matches, passing that result
 * directly to `update` would replace the last element of a nonempty list.
 * Check for `-1` before calling `update`.
 *
 * @func
 * @memberOf R
 * @since v0.14.0
 * @category List
 * @sig Number -> a -> [a] -> [a]
 * @param {Number} idx The index to update.
 * @param {*} x The value to exist at the given index of the returned array.
 * @param {Array|Arguments} list The source array-like object to be updated.
 * @return {Array} A copy of `list` with the value at index `idx` replaced with `x`.
 * @see R.adjust
 * @example
 *
 *      R.update(1, '_', ['a', 'b', 'c']);      //=> ['a', '_', 'c']
 *      R.update(-1, '_', ['a', 'b', 'c']);     //=> ['a', 'b', '_']
 *
 *      // out-of-range returns original list
 *      R.update(3, '_', ['a', 'b', 'c']);      //=> ['a', 'b', 'c']
 *      R.update(-4, '_', ['a', 'b', 'c']);     //=> ['a', 'b', 'c']
 *
 *      // guard against a missing match
 *      const xs = ['a', 'b', 'c'];
 *      const idx = R.findIndex(R.equals('z'), xs);
 *      idx === -1 ? xs : R.update(idx, '_', xs); //=> ['a', 'b', 'c']
 * @symb R.update(-1, a, [b, c]) = [b, a]
 * @symb R.update(0, a, [b, c]) = [a, c]
 * @symb R.update(1, a, [b, c]) = [b, a]
 */
var update = _curry3(function update(idx, x, list) {
  return adjust(idx, always(x), list);
});
export default update;
