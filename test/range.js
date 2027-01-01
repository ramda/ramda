var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('range', function() {

  it('returns list of numbers', function() {
    eq(R.range(0, 5), [0, 1, 2, 3, 4]);
    eq(R.range(4, 7), [4, 5, 6]);
    eq(R.range(1, 5.5), [1, 2, 3, 4, 5]);
    eq(R.range(1.5, 5.5), [1.5, 2.5, 3.5, 4.5]);
    eq(R.range(-3, 2), [-3, -2, -1, 0, 1]);
  });

  it('excludes the upper bound when subtraction rounds up', function() {
    eq(R.range(1.4, 4.4), [1.4, 2.4, 3.4]);
    eq(R.range(0, 1.0000000000000002), [0, 1]);
  });

  it('keeps the last value when subtraction rounds down', function() {
    eq(R.range(-1, 1.0000000000000002), [-1, 0, 1]);
    eq(R.range(-0.5, 0.5000000000000001), [-0.5, 0.5]);
    eq(R.range(-1, Number.MIN_VALUE), [-1, 0]);
  });

  it('excludes every offset that rounds to the upper bound', function() {
    var from = Math.pow(2, 55);
    var to = from + 8;
    var result = R.range(from, to);
    eq(result[0], from);
    eq(result[result.length - 1] < to, true);
  });

  it('returns the empty list if the first parameter is not larger than the second', function() {
    eq(R.range(7, 3), []);
    eq(R.range(5, 5), []);
  });

  it('returns an empty array if from > to', function() {
    var result = R.range(10, 5);
    eq(result, []);
    result.push(5);
    eq(R.range(10, 5), []);
  });

});
