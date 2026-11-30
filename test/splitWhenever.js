var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('splitWhenever', function() {
  it('Splits an array into slices, whenever the predicate returns true', function() {
    eq(R.splitWhenever(R.equals(2), [1, 2, 3, 2, 4, 5, 2, 6, 7]), [[1], [3], [4, 5], [6, 7]]);
    eq(R.splitWhenever(R.equals(2), [1, 2, 1]), [[1], [1]]);
    eq(R.splitWhenever(R.equals(1), [1, 2, 1]), [[2]]);
    eq(R.splitWhenever(R.equals(3), [1, 2, 1]), [[1, 2, 1]]);
    eq(R.splitWhenever(e => e % 2 === 0 ? true : false, [1, 2, 3, 2, 4, 5, 2, 6, 7]), [[1], [3], [5], [7]]);
    eq(R.splitWhenever(R.equals(3), []), []);
    eq(R.splitWhenever(R.equals(1), [1, 2, 3]), [[2, 3]]);
    eq(R.splitWhenever(R.equals(4), [1, 2, 3]), [[1, 2, 3]]);
  });

  it('passes the original position to a predicate wrapped with addIndex', function() {
    var splitIndexed = R.addIndex(R.splitWhenever);
    eq(splitIndexed(function(_, index) { return index === 2; }, ['a', 'b', 'c', 'd']), [['a', 'b'], ['d']]);
  });

  it('tests each element once in input order', function() {
    var list = [0, 1, 2, 0, 0, 3, 0];
    var seen = [];
    var chunks = R.splitWhenever(function(value) {
      seen.push(value);
      return value === 0;
    }, list);

    eq(chunks, [[1, 2], [3]]);
    eq(seen, list);
  });
});

