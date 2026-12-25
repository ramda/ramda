var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('median', function() {

  it('returns middle value of an odd-length list', function() {
    eq(R.median([2]), 2);
    eq(R.median([2, 9, 7]), 7);
  });

  it('returns mean of two middle values of a nonempty even-length list', function() {
    eq(R.median([7, 2]), 4.5);
    eq(R.median([7, 2, 10, 9]), 8);
  });

  it('avoids overflow when averaging large middle values', function() {
    eq(R.median([Number.MAX_VALUE, Number.MAX_VALUE]), Number.MAX_VALUE);
    eq(R.median([-1e308, -1.4e308, 0, -1.2e308]), -1.1e308);
  });

  it('preserves subnormal middle values', function() {
    eq(R.median([Number.MIN_VALUE, Number.MIN_VALUE]), Number.MIN_VALUE);
  });

  it('returns NaN for an empty list', function() {
    eq(R.identical(NaN, R.median([])), true);
  });

  it('handles array-like object', function() {
    eq(R.median((function() { return arguments; })(1, 2, 3)), 2);
  });

});
