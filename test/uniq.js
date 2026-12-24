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

  it('has R.equals semantics in long lists', function() {
    var pad = R.times(function(n) { return {pad: n}; }, 20).concat(R.times(R.of(Array), 20));
    var nested = function(value) { return {a: {b: {c: {d: value}}}}; };
    var uniq = function(list) { return R.drop(pad.length, R.uniq(pad.concat(list))); };
    eq(uniq([{a: 1, b: {c: 2, d: 3}}, {b: {d: 3, c: 2}, a: 1}]).length, 1);
    eq(uniq([nested(1), nested(2), nested(1)]), [nested(1), nested(2)]);
    eq(uniq([pad.concat(1), pad.concat(2), pad.concat(1)]), [pad.concat(1), pad.concat(2)]);
    eq(uniq([Object.assign([1], {a: 2, b: 3}), Object.assign([1], {b: 3, a: 2})]).length, 1);
    eq(uniq([{a: 0}, {a: -0}, {a: NaN}, {a: NaN}]).length, 3);
    eq(uniq([{a: new Just([42])}, {a: new Just([42])}]).length, 1);
  });

  it('does not compare each object with all others', function() {
    var reads = 0;
    var objects = R.times(function(id) {
      return Object.defineProperty({}, 'id', {
        enumerable: true,
        get: function() {
          reads += 1;
          return id;
        }
      });
    }, 1000);
    eq(R.uniq(objects).length, 1000);
    eq(reads < 10000, true);
  });

  it('handles null and undefined elements', function() {
    eq(R.uniq([void 0, null, void 0, null]), [void 0, null]);
  });

  it('uses reference equality for functions', function() {
    eq(R.uniq([R.add, R.identity, R.add, R.identity, R.add, R.identity]).length, 2);
  });

});
