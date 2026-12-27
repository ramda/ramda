var dropRepeatsWith = require('../../src/index.js').dropRepeatsWith;

var events = [];
for (var i = 0; i < 10000; i += 1) {
  events.push({time: i, status: Math.floor(i / 4) % 5});
}

function sameStatus(a, b) {
  return a.status === b.status;
}

module.exports = {
  name: 'dropRepeatsWith',
  tests: {
    'consecutive status updates': function() {
      return dropRepeatsWith(sameStatus, events);
    }
  }
};
