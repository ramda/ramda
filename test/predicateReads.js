var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('keeping the value that passed the predicate', function() {
  function check(name, source, key, expected) {
    var reads = 0;
    Object.defineProperty(source, key, {
      enumerable: true,
      get: function() {
        reads += 1;
        return reads;
      }
    });

    eq(R[name](function(value) { return value === 1; }, source), expected);
    eq(reads, 1);
  }

  it('pickBy on objects', function() { check('pickBy', {}, 'score', {score: 1}); });
  it('filter on objects', function() { check('filter', {}, 'score', {score: 1}); });
  it('filter on arrays', function() { check('filter', [], 0, [1]); });
  it('find', function() { check('find', [], 0, 1); });
  it('findLast', function() { check('findLast', [], 0, 1); });
});
