import _curry1 from './internal/_curry1.js';
import _isString from './internal/_isString.js';


/**
 * Returns a new list with its elements reversed, or a string with its UTF-16
 * code units reversed.
 *
 * For strings, this does not reverse Unicode code points or grapheme clusters.
 * Reversing a surrogate pair can produce an ill-formed string.
 *
 * @func
 * @memberOf R
 * @since v0.1.0
 * @category List
 * @sig [a] -> [a]
 * @sig String -> String
 * @param {Array|String} list
 * @return {Array|String}
 * @example
 *
 *      R.reverse([1, 2, 3]);  //=> [3, 2, 1]
 *      R.reverse([1, 2]);     //=> [2, 1]
 *      R.reverse([1]);        //=> [1]
 *      R.reverse([]);         //=> []
 *
 *      R.reverse('abc');      //=> 'cba'
 *      R.reverse('ab');       //=> 'ba'
 *      R.reverse('a');        //=> 'a'
 *      R.reverse('');         //=> ''
 *      R.reverse('\uD83D\uDE00'); //=> '\uDE00\uD83D'
 */
var reverse = _curry1(function reverse(list) {
  return _isString(list)
    ? list.split('').reverse().join('')
    : Array.prototype.slice.call(list, 0).reverse();
});
export default reverse;
