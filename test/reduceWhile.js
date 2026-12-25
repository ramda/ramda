var R = require('../source/index.js');
var eq = require('./shared/eq.js');

var isOdd = function(_, x) { return x % 2 !== 0; };

describe('reduceWhile', function() {
  it('reduces until its predicate fails', function() {
    eq(R.reduceWhile(isOdd, R.add, 0, [1, 3, 1, 5, 20, 7, 7, 7]), 10);
  });

  it('returns its accumulator when given an empty array', function() {
    eq(R.reduceWhile(isOdd, R.add, 101, []), 101);
  });

  it('short circuits with reduced', function() {
    var appendWhileLessThan10 = function(acc, val) {return val > 10 ? R.reduced(acc) : R.append(val, acc);};
    eq(R.reduceWhile(isOdd, appendWhileLessThan10, [], [1, 3, 1, 5, 20, 7]), [1, 3, 1, 5]);
    eq(R.reduceWhile(isOdd, appendWhileLessThan10, [], [1, 3, 2, 5, 20, 7]), [1, 3]);
  });

  it('reports an arity of 4', function() {
    eq(R.reduceWhile.length, 4);
  });

  it('works with flip when partially applied', function() {
    eq(R.flip(R.reduceWhile)(R.add)(isOdd, 0, [1, 3, 1, 5, 20, 7]), 10);
  });

  it('works with addIndex when partially applied', function() {
    var seen = [];
    var reduceWhileIndexed = R.addIndex(R.reduceWhile);
    var sumWhileLessThanThree = reduceWhileIndexed(function(acc, val, idx, list) {
      seen.push([val, idx, list]);
      return val < 3;
    }, R.add, 0);

    eq(sumWhileLessThanThree([1, 2, 3]), 3);
    eq(sumWhileLessThanThree([1, 2, 3]), 3);
    eq(seen, [
      [1, 0, [1, 2, 3]],
      [2, 1, [1, 2, 3]],
      [3, 2, [1, 2, 3]],
      [1, 0, [1, 2, 3]],
      [2, 1, [1, 2, 3]],
      [3, 2, [1, 2, 3]]
    ]);
  });
});
