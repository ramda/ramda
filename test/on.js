var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('on', function() {
  it('transforms and combines two values', function() {
    const containsInsensitive = R.on(R.includes, R.toLower);
    eq(containsInsensitive('o', 'FOO'), true);
  });

  it('has the correct arity', function() {
    eq(R.on.length, 4);
    eq(R.on(R.includes).length, 3);
    eq(R.on(R.includes, R.toLower).length, 2);
    eq(R.on(R.includes, R.toLower, 'o').length, 1);
  });

  it('works with arity-dependent combinators such as flip', function() {
    eq(R.flip(R.on).length, 4);
    eq(R.flip(R.on)(R.toLower)(R.includes)('o', 'FOO'), true);
    eq(R.on(R.__, R.toLower, 'o', 'FOO')(R.includes), true);
  });
});
