var assert = require('assert');

var R = require('../source/index.js');
var eq = require('./shared/eq.js');
var {Just} = require('./shared/Maybe.js');


describe('uniq', function() {
  it('returns a set from any array (i.e. purges duplicate elements)', function() {
    var list = [1, 2, 3, 1, 2, 3, 1, 2, 3];
    eq(R.uniq(list), [1, 2, 3]);
  });

  it('keeps elements from the left', function() {
    eq(R.uniq([1, 2, 3, 4, 1]), [1, 2, 3, 4]);
  });

  it('returns an empty array for an empty array', function() {
    eq(R.uniq([]), []);
  });

  it('has R.equals semantics', function() {
    eq(R.uniq([-0, -0]).length, 1);
    eq(R.uniq([0, -0]).length, 2);
    eq(R.uniq([NaN, NaN]).length, 1);
    eq(R.uniq([[1], [1]]).length, 1);
    eq(R.uniq([new Just([42]), new Just([42])]).length, 1);
  });

  it('handles null and undefined elements', function() {
    eq(R.uniq([void 0, null, void 0, null]), [void 0, null]);
  });

  it('keeps distinct symbols with the same description', function() {
    var a = Symbol('id');
    var b = Symbol('id');
    assert.deepStrictEqual(R.uniq([a, b, a, b]), [a, b]);
  });

  /* globals BigInt */
  (typeof BigInt === 'function' ? it : it.skip)('distinguishes bigints from numbers and strings', function() {
    var zero = BigInt(0);
    assert.deepStrictEqual(R.uniq([zero, 0, '0', BigInt('0')]), [zero, 0, '0']);
  });

  it('uses reference equality for functions', function() {
    eq(R.uniq([R.add, R.identity, R.add, R.identity, R.add, R.identity]).length, 2);
  });

});
