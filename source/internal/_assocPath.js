import _isInteger from './_isInteger.js';
import _assoc from './_assoc.js';
import isNil from '../isNil.js';
import _prop from './_prop.js';

export default function _assocPath(path, val, obj, offset) {
  if (path.length === 0) {
    return val;
  }
  var pos = offset || 0;
  var idx = path[pos];
  if (pos + 1 < path.length) {
    var nextObj = _prop(idx, obj);
    if (isNil(nextObj) || typeof nextObj !== 'object') {
      nextObj = _isInteger(path[pos + 1]) ? [] : {};
    }
    // Snapshot the tail before nested getters can change the caller's path.
    val = offset === undefined
      ? _assocPath(Array.prototype.slice.call(path, 1), val, nextObj, 0)
      : _assocPath(path, val, nextObj, pos + 1);
  }
  return _assoc(idx, val, obj);
}
