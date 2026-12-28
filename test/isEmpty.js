var vm = require('vm');

var R = require('../source/index.js');
var eq = require('./shared/eq.js');


describe('isEmpty', function() {

  it('returns false for null', function() {
    eq(R.isEmpty(null), false);
  });

  it('returns false for undefined', function() {
    eq(R.isEmpty(undefined), false);
  });

  it('returns true for empty string', function() {
    eq(R.isEmpty(''), true);
    eq(R.isEmpty(' '), false);
  });

  it('returns true for empty array', function() {
    eq(R.isEmpty([]), true);
    eq(R.isEmpty([[]]), false);
  });

  it('returns true for empty typed array', function() {
    eq(R.isEmpty(Uint8Array.from('')), true);
    eq(R.isEmpty(Float32Array.from('')), true);
    eq(R.isEmpty(new Float32Array([])), true);
    eq(R.isEmpty(Uint8Array.from('1')), false);
    eq(R.isEmpty(Float32Array.from('1')), false);
    eq(R.isEmpty(new Float32Array([1])), false);
  });

  it('returns true for empty object', function() {
    eq(R.isEmpty({}), true);
    eq(R.isEmpty({x: 0}), false);
  });

  it('returns true for empty arguments object', function() {
    eq(R.isEmpty((function() { return arguments; })()), true);
    eq(R.isEmpty((function() { return arguments; })(0)), false);
  });

  it('checks the length of a NodeList', function() {
    var nodeList = Object.defineProperty({length: 0}, Symbol.toStringTag, {value: 'NodeList'});

    eq(R.isEmpty(nodeList), true);
    eq(R.isNotEmpty(nodeList), false);

    nodeList.length = 1;
    eq(R.isEmpty(nodeList), false);
    eq(R.isNotEmpty(nodeList), true);
  });

  it('returns false for an ordinary object with a zero length', function() {
    eq(R.isEmpty({length: 0}), false);
  });

  it('uses custom empty values before checking NodeList length', function() {
    var nodeList = Object.defineProperty({length: 1}, Symbol.toStringTag, {value: 'NodeList'});
    nodeList.empty = function() { return nodeList; };
    eq(R.isEmpty(nodeList), true);

    nodeList['fantasy-land/empty'] = function() { return {}; };
    eq(R.isEmpty(nodeList), false);
  });

  it('returns false for every other value', function() {
    eq(R.isEmpty(0), false);
    eq(R.isEmpty(NaN), false);
    eq(R.isEmpty(['']), false);
  });

  it('returns correctly for Set', function() {
    eq(R.isEmpty(new Set()), true);
    eq(R.isEmpty(new Set([1])), false);
  });

  it('returns correctly for Map', function() {
    eq(R.isEmpty(new Map()), true);
    eq(R.isEmpty(new Map([['a', 1]])), false);
  });

  it('checks Sets from another realm', function() {
    eq(R.isEmpty(vm.runInNewContext('new Set()')), true);
    eq(R.isEmpty(vm.runInNewContext('new Set([1])')), false);
  });

  it('checks Maps from another realm', function() {
    eq(R.isEmpty(vm.runInNewContext('new Map()')), true);
    eq(R.isEmpty(vm.runInNewContext('new Map([[1, 2]])')), false);
  });
});
