var flatten = require('../../src/index.js').flatten;
var unnest = require('../../src/index.js').unnest;

var flat = [];
var pairs = [];
var nested = [];
for (var i = 0; i < 512; i += 1) {
  flat.push(i);
  if (i % 2 === 0) {
    pairs.push([i, i + 1]);
  }
  nested = [i, nested];
}

module.exports = {
  name: 'flatten',
  tests: {
    'flat list': function() {
      return flatten(flat);
    },
    'list of pairs': function() {
      return flatten(pairs);
    },
    'unnest pairs': function() {
      return unnest(pairs);
    },
    'nested list': function() {
      return flatten(nested);
    }
  }
};
