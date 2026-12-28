var assert = require('assert');

var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('dissocPath', function() {
  it('makes a shallow clone of an object, omitting only what is necessary for the path', function() {
    var obj1 = {a: {b: 1, c: 2, d: {e: 3}}, f: [{ g: 4}, {h: 5, i: 6, j: {k: 7, l: 8}}], m: 9};
    var obj2 = R.dissocPath(['f', 1, 'i'], obj1);
    eq(obj2,
      {a: {b: 1, c: 2, d: {e: 3}}, f: [{g: 4}, {h: 5, j: {k: 7, l: 8}}], m: 9}
    );
    // Note: reference equality below!
    assert.strictEqual(obj2.a, obj1.a);
    assert.strictEqual(obj2.m, obj1.m);
    assert.strictEqual(obj2.f[0], obj1.f[0]);
    assert.strictEqual(obj2.f[1].h, obj1.f[1].h);
    assert.strictEqual(obj2.f[1].j, obj1.f[1].j);
  });

  it('keeps symbol siblings at every level of a nested path', function() {
    var branch = Symbol('branch');
    var meta = Symbol('meta');
    var obj = {};
    obj[meta] = {};
    obj[branch] = [{a: 1, b: 2}];
    obj[branch][meta] = {};
    obj[branch][0][meta] = {};

    var result = R.dissocPath([branch, 0, 'a'], obj);
    eq(result[branch][0].a, undefined);
    eq(result[branch][0].b, 2);
    eq(obj[branch][0].a, 1);
    assert.strictEqual(result[meta], obj[meta]);
    assert.strictEqual(result[branch][meta], obj[branch][meta]);
    assert.strictEqual(result[branch][0][meta], obj[branch][0][meta]);
  });

  it('preserves a null symbol property when its child cannot be removed', function() {
    var key = Symbol('key');
    var obj = {};
    obj[key] = null;
    var result = R.dissocPath([key, 'missing'], obj);
    assert.notStrictEqual(result, obj);
    assert.strictEqual(result[key], null);
  });

  it('reads an enumerable symbol getter only once along the path', function() {
    var key = Symbol('branch');
    [null, undefined, {a: 1, b: 2}].forEach(function(value) {
      var reads = 0;
      var obj = {};
      Object.defineProperty(obj, key, {
        enumerable: true,
        get: function() {
          reads += 1;
          return value;
        }
      });

      var result = R.dissocPath([key, 'a'], obj);
      assert.strictEqual(reads, 1);
      assert.deepStrictEqual(Object.getOwnPropertySymbols(result), [key]);
      assert.deepStrictEqual(result[key], value == null ? value : {b: 2});
    });
  });

  it('copies arrays without consulting the spreadable flag twice', function() {
    [true, false].forEach(function(spreadable) {
      var reads = 0;
      var items = [{a: 1, b: 2}, null, 'keep'];
      Object.defineProperty(items, Symbol.isConcatSpreadable, {
        enumerable: true,
        get: function() {
          reads += 1;
          return spreadable;
        }
      });

      var result = R.dissocPath([0, 'a'], items);
      assert.strictEqual(reads, 1);
      assert.strictEqual(result[Symbol.isConcatSpreadable], spreadable);
      assert.deepStrictEqual(result.slice(), [{b: 2}, null, 'keep']);
      assert.strictEqual(items[0].a, 1);
    });
  });

  it('does not try to omit inner properties that do not exist', function() {
    var obj1 = {a: 1, b: {c: 2, d: 3}, e: 4, f: 5};
    var obj2 = R.dissocPath(['x', 0, 'z'], obj1);
    eq(obj2, {a: 1, b: {c: 2, d: 3}, e: 4, f: 5});
    // Note: reference equality below!
    assert.strictEqual(obj2.a, obj1.a);
    assert.strictEqual(obj2.b, obj1.b);
    assert.strictEqual(obj2.f, obj1.f);
  });

  it('leaves an empty object when all properties omitted', function() {
    var obj1 = {a: 1, b: {c: 2}, d: 3};
    var obj2 = R.dissocPath(['b', 'c'], obj1);
    eq(obj2,
      {a: 1, b: {}, d: 3}
    );
  });

  it('leaves an empty array when all indexes are omitted', function() {
    var obj1 = {a: 1, b: [2], d: 3};
    var obj2 = R.dissocPath(['b', 0], obj1);
    eq(obj2,
      {a: 1, b: [], d: 3}
    );
  });

  it('flattens properties from prototype', function() {
    var F = function() {};
    F.prototype.a = 1;
    var obj1 = new F();
    obj1.b = {c: 2, d: 3};
    var obj2 = R.dissocPath(['b', 'c'], obj1);
    eq(obj2,
      {a: 1, b: {d: 3}}
    );
  });

  it('accepts empty path', function() {
    eq(R.dissocPath([], {a: 1, b: 2}), {a: 1, b: 2});
  });

  it('allow integer to be used as key for object', function() {
    eq(R.dissocPath([42], {a: 1, b: 2, 42: 3}), {a: 1, b: 2});
  });

  it('support remove null/undefined value path', function() {
    eq(R.dissocPath(['c', 'd'], {a: 1, b: 2, c: null}), {a: 1, b: 2, c: null});
    eq(R.dissocPath(['c', 'd'], {a: 1, b: 2, c: undefined}), {a: 1, b: 2, c: undefined});

    var obj1 = {a: 1, b: 2};
    var obj2 = R.dissocPath(['c', 'd'], obj1);

    eq(obj2, obj1);

    // Note: reference equality below!
    assert.notStrictEqual(obj2, obj1);
  });

});
