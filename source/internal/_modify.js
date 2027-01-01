import _isArray from './_isArray.js';
import _isInteger from './_isInteger.js';

/**
 * Makes a shallow clone of an object, applying the given fn to the specified
 * property with the given value. Note that this copies and flattens prototype
 * properties onto the new object as well. All non-primitive properties are
 * copied by reference.
 *
 * @private
 * @param {String|Number|Symbol} prop The property name to set
 * @param {Function} fn The function to apply to the property
 * @param {Object|Array} obj The object to clone
 * @return {Object|Array} A new object equivalent to the original except for the changed property.
 */
export default function _modify(prop, fn, obj) {
  if (_isInteger(prop) && _isArray(obj)) {
    var arr = [].concat(obj);
    arr[prop] = fn(arr[prop]);
    return arr;
  }

  var result = {};
  for (var p in obj) {
    result[p] = obj[p];
  }
  // The loop above skips symbols and non-enumerable properties. Other values are
  // read from the copy, so that getters are only called once.
  var skipped = typeof prop === 'symbol' || !Object.prototype.propertyIsEnumerable.call(obj, prop);
  result[prop] = fn(skipped ? obj[prop] : result[prop]);
  return result;
}
