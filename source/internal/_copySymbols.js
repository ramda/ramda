// Copy own enumerable symbols, skipping a deleted key or an updated child.
export default function _copySymbols(obj, result, skip) {
  if (typeof Object.getOwnPropertySymbols === 'function') {
    var symbols = Object.getOwnPropertySymbols(obj);
    for (var i = 0; i < symbols.length; i += 1) {
      var key = symbols[i];
      if (key !== skip && Object.prototype.propertyIsEnumerable.call(obj, key)) {
        result[key] = obj[key];
      }
    }
  }
  return result;
}
