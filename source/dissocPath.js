import _copySymbols from './internal/_copySymbols.js';
import _curry2 from './internal/_curry2.js';
import _dissoc from './internal/_dissoc.js';
import _has from './internal/_has.js';
import _isInteger from './internal/_isInteger.js';
import _isArray from './internal/_isArray.js';

/**
 * Makes a shallow clone of an object. Note that this copies and flattens
 * prototype properties onto the new object as well. All non-primitive
 * properties are copied by reference.
 *
 * @private
 * @param {String|Integer} prop The prop operating
 * @param {Object|Array} obj The object to clone
 * @return {Object|Array} A new object equivalent to the original.
 */
function _shallowCloneObject(prop, obj) {
  if (_isInteger(prop) && _isArray(obj)) {
    if (typeof Symbol === 'undefined' || !(Symbol.isConcatSpreadable in obj)) {
      return [].concat(obj);
    }
    // concat would read this symbol and can wrap the array instead of copying it.
    var array = new Array(obj.length);
    for (var i = 0; i < array.length; i += 1) {
      if (i in obj) {
        array[i] = obj[i];
      }
    }
    return array;
  }

  var result = {};
  for (var p in obj) {
    result[p] = obj[p];
  }
  return result;
}

/**
 * Makes a shallow clone of an object, omitting the property at the given path.
 * Note that this copies and flattens prototype properties onto the new object
 * as well. All non-primitive properties are copied by reference.
 *
 * @func
 * @memberOf R
 * @since v0.11.0
 * @category Object
 * @typedefn Idx = String | Int | Symbol
 * @sig [Idx] -> {k: v} -> {k: v}
 * @param {Array} path The path to the value to omit
 * @param {Object} obj The object to clone
 * @return {Object} A new object without the property at path
 * @see R.assocPath
 * @example
 *
 *      R.dissocPath(['a', 'b', 'c'], {a: {b: {c: 42}}}); //=> {a: {b: {}}}
 */
var dissocPath = _curry2(function dissocPath(path, obj) {
  if (obj == null) {
    return obj;
  }

  switch (path.length) {
    case 0:
      return obj;
    case 1:
      return _copySymbols(obj, _dissoc(path[0], obj), path[0]);
    default:
      var head = path[0];
      var tail = Array.prototype.slice.call(path, 1);
      var copy = _copySymbols(obj, _shallowCloneObject(head, obj));
      // Reuse copied values so enumerable getters are not read twice.
      var child = _has(head, copy) ? copy[head] : obj[head];
      if (child != null) {
        var key = _isInteger(head) && head < 0 && _isArray(obj) ? obj.length + head : head;
        copy[key] = dissocPath(tail, child);
      }
      return copy;
  }
});
export default dissocPath;
