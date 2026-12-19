import _arrayFromIterator from './_arrayFromIterator.js';
import _functionName from './_functionName.js';
import _has from './_has.js';
import _objectIs from './_objectIs.js';
import keys from '../keys.js';
import type from '../type.js';

/**
 * private _uniqContentEquals function.
 * That function is checking equality of 2 iterator contents as multisets,
 * assuming the two iterators have the same length (guaranteed by the caller).
 *
 * Members are matched greedily: each element of *a* consumes the first
 * not-yet-consumed value-equal element of *b*. This is symmetric and handles
 * value-equal but reference-distinct members with correct multiplicity, e.g.
 * - `new Set([{v: 1}, {v: 1}])` vs `new Set([{v: 1}, {v: 2}])` (unequal)
 * - `[{v: 1}, {v: 1}, {v: 2}]` vs `[{v: 1}, {v: 2}, {v: 2}]` (unequal)
 * */

function _uniqContentEquals(aIterator, bIterator, stackA, stackB) {
  var a = _arrayFromIterator(aIterator);
  var b = _arrayFromIterator(bIterator);

  function eq(_a, _b) {
    return _equals(_a, _b, stackA.slice(), stackB.slice());
  }

  if (a.length !== b.length) {
    return false;
  }

  var consumed = [];
  var idx = 0;
  while (idx < a.length) {
    var found = false;
    var jdx = 0;
    while (jdx < b.length) {
      if (!consumed[jdx] && eq(a[idx], b[jdx])) {
        consumed[jdx] = true;
        found = true;
        break;
      }
      jdx += 1;
    }
    if (!found) {
      return false;
    }
    idx += 1;
  }
  return true;
}

export default function _equals(a, b, stackA, stackB) {
  if (_objectIs(a, b)) {
    return true;
  }

  var typeA = type(a);

  if (typeA !== type(b)) {
    return false;
  }

  if (typeof a['fantasy-land/equals'] === 'function' || typeof b['fantasy-land/equals'] === 'function') {
    return typeof a['fantasy-land/equals'] === 'function' && a['fantasy-land/equals'](b) &&
      typeof b['fantasy-land/equals'] === 'function' && b['fantasy-land/equals'](a);
  }

  if (typeof a.equals === 'function' || typeof b.equals === 'function') {
    return typeof a.equals === 'function' && a.equals(b) &&
      typeof b.equals === 'function' && b.equals(a);
  }

  switch (typeA) {
    case 'Arguments':
    case 'Array':
    case 'Object':
      if (typeof a.constructor === 'function' &&
        _functionName(a.constructor) === 'Promise') {
        return a === b;
      }
      break;
    case 'Boolean':
    case 'Number':
    case 'String':
      if (!(typeof a === typeof b && _objectIs(a.valueOf(), b.valueOf()))) {
        return false;
      }
      break;
    case 'Date':
      if (!_objectIs(a.valueOf(), b.valueOf())) {
        return false;
      }
      break;
    case 'Error':
      return a.name === b.name && a.message === b.message;
    case 'RegExp':
      if (!(a.source === b.source &&
          a.global === b.global &&
          a.ignoreCase === b.ignoreCase &&
          a.multiline === b.multiline &&
          a.sticky === b.sticky &&
          a.unicode === b.unicode &&
          a.dotAll === b.dotAll &&
          a.hasIndices === b.hasIndices &&
          a.unicodeSets === b.unicodeSets)) {
        return false;
      }
      break;
  }

  var idx = stackA.length - 1;
  while (idx >= 0) {
    if (stackA[idx] === a) {
      return stackB[idx] === b;
    }
    idx -= 1;
  }

  switch (typeA) {
    case 'NodeList':
      if (a.length !== b.length) {
        return false;
      }
      for (var nodeIndex = 0; nodeIndex < a.length; nodeIndex += 1) {
        if (a[nodeIndex] !== b[nodeIndex]) {
          return false;
        }
      }
      return true;
    case 'Map':
      if (a.size !== b.size) {
        return false;
      }

      return _uniqContentEquals(a.entries(), b.entries(), stackA.concat([a]), stackB.concat([b]));
    case 'Set':
      if (a.size !== b.size) {
        return false;
      }

      return _uniqContentEquals(a.values(), b.values(), stackA.concat([a]), stackB.concat([b]));
    case 'Arguments':
    case 'Array':
    case 'Object':
    case 'Boolean':
    case 'Number':
    case 'String':
    case 'Date':
    case 'Error':
    case 'RegExp':
    case 'Int8Array':
    case 'Uint8Array':
    case 'Uint8ClampedArray':
    case 'Int16Array':
    case 'Uint16Array':
    case 'Int32Array':
    case 'Uint32Array':
    case 'Float32Array':
    case 'Float64Array':
    case 'ArrayBuffer':
      break;
    case 'DataView':
      if (a.byteLength !== b.byteLength) {
        return false;
      }
      var i = 0;
      while (i < a.byteLength) {
        if (a.getUint8(i) !== b.getUint8(i)) {
          return false;
        }
        i += 1;
      }
      break;
    default:
      // Values of other types are only equal if identical.
      return false;
  }

  var keysA = keys(a);
  if (keysA.length !== keys(b).length) {
    return false;
  }

  var extendedStackA = stackA.concat([a]);
  var extendedStackB = stackB.concat([b]);

  idx = keysA.length - 1;
  while (idx >= 0) {
    var key = keysA[idx];
    if (!(_has(key, b) && _equals(b[key], a[key], extendedStackA, extendedStackB))) {
      return false;
    }
    idx -= 1;
  }
  return true;
}
