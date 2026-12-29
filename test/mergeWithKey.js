var assert = require('assert');

var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('mergeWithKey', function() {
  function last(k, x, y) { return y; }

  it('takes two objects, merges their own properties and returns a new object', function() {
    var a = {w: 1, x: 2};
    var b = {y: 3, z: 4};
    eq(R.mergeWithKey(last, a, b), {w: 1, x: 2, y: 3, z: 4});
  });

  it('applies the provided function to the key, the value from the first object' +
    ' and the value from the second object to determine the value for keys that' +
    ' exist in both objects', function() {
    var a = {a: 'b', x: 'd'};
    var b = {a: 'c', y: 'e'};
    var c = R.mergeWithKey(function(k, a, b) { return k + a + b; }, a, b);
    eq(c, {a: 'abc', x: 'd', y: 'e'});
  });

  it('is not destructive', function() {
    var a = {w: 1, x: 2};
    var res = R.mergeWithKey(last, a, {x: 5});
    assert.notStrictEqual(a, res);
    eq(res, {w: 1, x: 5});
  });

  it('reports only own properties', function() {
    var a = {w: 1, x: 2};
    function Cla() {}
    Cla.prototype.x = 5;
    eq(R.mergeWithKey(last, new Cla(), a), {w: 1, x: 2});
    eq(R.mergeWithKey(last, a, new Cla()), {w: 1, x: 2});
  });

  it('merges own enumerable symbol-keyed properties', function() {
    var key = Symbol('key');
    var other = Symbol('other');
    var hidden = Symbol('hidden');
    var a = {w: 1};
    var b = {x: 2};
    a[key] = 1;
    b[key] = 2;
    b[other] = 3;
    Object.defineProperty(b, hidden, {value: 4, enumerable: false});

    var res = R.mergeWithKey(function(k, x, y) { return x + y; }, a, b);
    eq(res, {w: 1, x: 2});
    assert.strictEqual(res[key], 3);
    assert.strictEqual(res[other], 3);
    assert.strictEqual(Object.prototype.hasOwnProperty.call(res, hidden), false);

    // The deep variants build on mergeWithKey, so they keep symbols too.
    var nested = {};
    nested[key] = {y: 2};
    var left = {};
    left[key] = {x: 1};
    assert.deepStrictEqual(R.mergeDeepRight(left, nested)[key], {x: 1, y: 2});
    });

    it('ignores a non-enumerable symbol on the right with the same key', function() {
    var key = Symbol('key');
    var a = {};
    var b = {};
    var reads = 0;
    a[key] = 1;
    Object.defineProperty(b, key, {
      enumerable: false,
      get: function() { reads += 1; return 2; }
    });

    var res = R.mergeWithKey(function(k, x, y) { return x + y; }, a, b);
    assert.strictEqual(res[key], 1);
    assert.strictEqual(reads, 0);
    });

  describe('acts as if nil values are simply empty objects', function() {
    var a = {a: 'b', x: 'd'};
    var b = {a: 'c', y: 'e'};
    const combine = function(k, a, b) { return k + a + b; };

    eq(R.mergeWithKey(combine, a, b), {a: 'abc', x: 'd', y: 'e'});

    it('... if the first object is nil', function() {
      eq(R.mergeWithKey(combine, null, b), b);

    });

    it('... if the second object is nil', function() {
      eq(R.mergeWithKey(combine, a, undefined), a);
    });

    it('... if both objects are nil', function() {
      eq(R.mergeWithKey(combine, null, undefined), {});
    });
  });

});
