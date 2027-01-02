import _clone from './_clone.js';
import _xfBase from './_xfBase.js';
import keys from '../keys.js';


function XReduceBy(valueFn, valueAcc, keyFn, xf) {
  this.valueFn = valueFn;
  this.valueAcc = valueAcc;
  this.keyFn = keyFn;
  this.xf = xf;
  this.inputs = {};
}
XReduceBy.prototype['@@transducer/init'] = _xfBase.init;
XReduceBy.prototype['@@transducer/result'] = function(result) {
  var inputKeys = keys(this.inputs);
  if (typeof Object.getOwnPropertySymbols === 'function') {
    var symbols = Object.getOwnPropertySymbols(this.inputs);
    if (symbols.length) {
      inputKeys = inputKeys.concat(symbols);
    }
  }
  for (var idx = 0; idx < inputKeys.length; idx += 1) {
    result = this.xf['@@transducer/step'](result, this.inputs[inputKeys[idx]]);
    if (result['@@transducer/reduced']) {
      result = result['@@transducer/value'];
      break;
    }
  }
  this.inputs = null;
  return this.xf['@@transducer/result'](result);
};
XReduceBy.prototype['@@transducer/step'] = function(result, input) {
  var key = this.keyFn(input);
  this.inputs[key] = this.inputs[key] || [key, _clone(this.valueAcc, false)];
  this.inputs[key][1] = this.valueFn(this.inputs[key][1], input);
  return result;
};

export default function _xreduceBy(valueFn, valueAcc, keyFn) {
  return function(xf) {
    return new XReduceBy(valueFn, valueAcc, keyFn, xf);
  };
}
