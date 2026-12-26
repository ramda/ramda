export default function _filter(fn, list) {
  var idx = 0;
  var len = list.length;
  var result = [];

  while (idx < len) {
    var value = list[idx];
    if (fn(value)) {
      result[result.length] = value;
    }
    idx += 1;
  }
  return result;
}
