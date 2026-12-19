var assert = require('assert');


describe('CommonJS build', function() {
  if (!process.versions || !process.versions.node) {
    return;
  }

  it('keeps pure annotations on factory calls but not generated requires', function() {
    // Keep Babel out of the browser test bundle.
    var babel = module.require('@babel/core');
    var source = [
      "import factory from './factory.js';",
      'var value = factory();',
      "export {default as other} from './other.js';"
    ].join('\n');
    var code = babel.transformSync(source, {
      filename: 'source/index.js',
      envName: 'cjs'
    }).code;

    assert.ok(/var factory = require\(/.test(code));
    assert.ok(/module\.exports\.other = require\(/.test(code));
    assert.ok(code.indexOf('/*#__PURE__*/factory()') >= 0);
  });
});
