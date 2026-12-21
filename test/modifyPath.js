var assert = require('assert');

var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('modifyPath', function() {
  it('applies the transformation to an existing symbol-keyed value', function() {
    var key = Symbol('count');
    var object = {nested: {[key]: 2}};
    var seen;
    var created = R.modifyPath(['nested', key], function(value) {
      seen = value;
      return value + 1;
    }, object);
    assert.strictEqual(seen, 2);
    assert.strictEqual(created.nested[key], 3);
    assert.strictEqual(object.nested[key], 2);
  });

  it('creates a new object by applying the `transformation` function to the given `properties` of the `object`', function() {
    var object   = {a: 'Tomato', b: { c: { d: [100, 101, 102] } }, e: { f: 'g', h: [1, 2, 3]  }};
    var expected = {a: 'Tomato', b: { c: { d: [100, 102, 102] } }, e: { f: 'g', h: [1, 2, 3] }};
    var created  = R.modifyPath(['b', 'c', 'd', 1], R.add(1), object);
    eq(created, expected);
    // Note: reference equality below!
    assert.strictEqual(object.a, created.a);
    assert.strictEqual(object.e, created.e);
    assert.strictEqual(object.e.h, created.e.h);
  });

  it('returns the original object if object does not contain the key', function() {
    var object  = {a: 'Tomato', b: { c: { d: [100, 101, 102] } }, e: { f: 'g', h: [1, 2, 3]  }};
    var created = R.modifyPath(['b', 'nonexistent', 'd', 1], R.add(1), object);
    eq(created, object);
    // Note: reference equality below!
    assert.strictEqual(object, created);
  });

  it('modifies the original object if path is empty array', function() {
    var object  = {a: 'Tomato', b: { c: { d: [100, 101, 102] } }, e: { f: 'g', h: [1, 2, 3]  }};
    var expected = {a: 'Tomato', b: 'Potato', e: { f: 'g', h: [1, 2, 3] }};
    var created = R.modifyPath([], R.assoc('b', 'Potato'), object);
    eq(created, expected);
  });

  it('is not destructive', function() {
    var object   = {a: 'Tomato', b: { c: { d: [100, 101, 102] } }, e: { f: 'g', h: [1, 2, 3]  }};
    var expected = {a: 'Tomato', b: { c: { d: [100, 101, 102] } }, e: { f: 'g', h: [1, 2, 3]  }};
    R.modifyPath(['b', 'c', 'd', 1], R.add(1), object);
    eq(object, expected);
  });

  it('handles negative indexes from end of array', function() {
    eq(R.modifyPath([-1], R.add(1), [1, 2, 3]), [1, 2, 4]);
    eq(R.modifyPath(['a', -1], R.add(1), {a: [1, 2, 3]}), {a: [1, 2, 4]});
    eq(R.modifyPath([-1, 'a'], R.add(1), [{a: 1}, {a: 2}]), [{a: 1}, {a: 3}]);
  });

  it('returns the original object if a negative index is out of bounds', function() {
    var object = [1, 2, 3];
    assert.strictEqual(R.modifyPath([-4], R.add(1), object), object);
    assert.strictEqual(R.modifyPath([-4, 'a'], R.add(1), object), object);
  });

  it('throws error for non-function transformations', function() {
    var object   = {a: 'Tomato', b: { c: { d: [100, 101, 102] } }, e: { f: 'g', h: [1, 2, 3]  }};
    assert.throws(
      function() { R.modifyPath(['b', 'c', 'd', 1], 2, object) ;},
      function(err) {
        return err.constructor === TypeError &&
               err.message === 'fn is not a function';
      }
    );
  });

});
