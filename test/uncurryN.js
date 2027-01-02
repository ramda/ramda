var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('uncurryN', function() {
  function a2(a) {
    return function(b) {
      return a + b;
    };
  }

  function a3(a) {
    return function(b) {
      return function(c) {
        return a + b + c;
      };
    };
  }

  function a3b(a) {
    return function(b) {
      return function(c) {
        return a + b + c + (arguments[1] || 0) + (arguments[2] || 0);
      };
    };
  }

  function a4(a) {
    return function(b) {
      return function(c) {
        return function(d) {
          return a + b + c + d;
        };
      };
    };
  }

  it('accepts an arity', function() {
    var uncurried = R.uncurryN(3, a3);
    eq(uncurried(1, 2, 3), 6);
  });

  it('returns a function of the specified arity', function() {
    eq(R.uncurryN(2, a2).length, 2);
    eq(R.uncurryN(3, a3).length, 3);
    eq(R.uncurryN(4, a4).length, 4);
  });

  it('forwards extra arguments', function() {
    var g = R.uncurryN(3, a3b);

    eq(g(1, 2, 3), 6);
    eq(g(1, 2, 3, 4), 10);
    eq(g(1, 2, 3, 4, 5), 15);
  });

  it('works with ordinary uncurried functions', function() {
    eq(R.uncurryN(2, function(a, b) { return a + b; })(10, 20), 30);
    eq(R.uncurryN(3, function(a, b, c) { return a + b + c; })(10, 20, 30), 60);
  });

  it('works with ramda-curried functions', function() {
    eq(R.uncurryN(2, R.add)(10, 20), 30);
  });

  it('stops invoking once depth arguments have been consumed', function() {
    var invoked = false;
    var makeThunk = function(a, b) {
      return function() {
        invoked = true;
        return a + b;
      };
    };
    var thunk = R.uncurryN(2, makeThunk)(1, 2);
    eq(invoked, false);
    eq(typeof thunk, 'function');
    eq(thunk(), 3);

    var f1 = function(a, b) {
      return function(c) {
        return function(d) {
          return a + b + c + d;
        };
      };
    };
    eq(R.uncurryN(2, f1)(1, 2)(3)(4), 10);
    eq(R.uncurryN(3, f1)(1, 2, 3)(4), 10);

    var f2 = function(a) {
      return function(b, c) {
        return function(d) {
          return a + b + c + d;
        };
      };
    };
    eq(R.uncurryN(3, f2)(1, 2, 3)(4), 10);
  });

  it('forwards extra arguments when a multi-argument function reaches depth', function() {
    var f1 = function(a, b) {
      return a + b + (arguments[2] || 0);
    };
    eq(R.uncurryN(2, f1)(1, 2, 3), 6);

    var f2 = function(a, b) {
      return function(c) {
        return a + b + c + (arguments[1] || 0);
      };
    };
    eq(R.uncurryN(3, f2)(1, 2, 3, 4), 10);

    var f3 = function(a, b) {
      var extra = arguments[2];
      return function(c) {
        return [a, b, extra, c];
      };
    };
    eq(R.uncurryN(2, f3)(1, 2, 3)(4), [1, 2, 3, 4]);
  });

  it('returns a function that supports R.__ placeholder', function() {
    var g = R.uncurryN(3, a3);
    var _ = R.__;

    eq(g(1)(2)(3), 6);
    eq(g(1)(2, 3), 6);
    eq(g(1, 2)(3), 6);
    eq(g(1, 2, 3), 6);

    eq(g(_, 2, 3)(1), 6);
    eq(g(1, _, 3)(2), 6);
    eq(g(1, 2, _)(3), 6);

    eq(g(1, _, _)(2)(3), 6);
    eq(g(_, 2, _)(1)(3), 6);
    eq(g(_, _, 3)(1)(2), 6);

    eq(g(1, _, _)(2, 3), 6);
    eq(g(_, 2, _)(1, 3), 6);
    eq(g(_, _, 3)(1, 2), 6);

    eq(g(1, _, _)(_, 3)(2), 6);
    eq(g(_, 2, _)(_, 3)(1), 6);
    eq(g(_, _, 3)(_, 2)(1), 6);

    eq(g(_, _, _)(_, _)(_)(1, 2, 3), 6);
    eq(g(_, _, _)(1, _, _)(_, _)(2, _)(_)(3), 6);
  });

});
