var assert = require('assert');

var R = require('../source/index.js');
var eq = require('./shared/eq.js');

var list = ['a', 'b', 'c', 'd', 'e', 'f'];

describe('move', function() {
  it('moves an element from an index to another', function() {
    eq(R.move(0, 1, list), ['b', 'a', 'c', 'd', 'e', 'f']);
    eq(R.move(2, 1, list), ['a', 'c', 'b', 'd', 'e', 'f']);
    eq(R.move(-1, 0, list), ['f', 'a', 'b', 'c', 'd', 'e']);
    eq(R.move(0, -1, list), ['b', 'c', 'd', 'e', 'f', 'a']);
  });

  it('returns the original list without reading elements for out-of-bounds moves', function() {
    var xs = [1, 2];
    Object.defineProperty(xs, 0, {
      get: function() { throw new Error('unexpected read'); }
    });
    assert.strictEqual(R.move(xs.length, 0, xs), xs);
    assert.strictEqual(R.move(0, -xs.length - 1, xs), xs);
  });

  it('moves a hole without turning it into an explicit undefined', function() {
    var xs = new Array(3);
    xs[0] = 'a';
    xs[2] = 'b';
    var moved = R.move(1, -1, xs);
    eq(moved.slice(0, 2), ['a', 'b']);
    eq(moved.length, 3);
    eq(2 in moved, false);
    eq(1 in xs, false);
  });

  it('does nothing when indexes are outside the list outbounds', function() {
    eq(R.move(-20, 2, list), list);
    eq(R.move(20, 2, list), list);
    eq(R.move(2, 20, list), list);
    eq(R.move(2, -20, list), list);
    eq(R.move(20, 20, list), list);
    eq(R.move(-20, -20, list), list);
  });
});
