var fs = require('fs');
var path = require('path');
var pkg = require('../package.json');

// xyz runs this script before it bumps the version in package.json, so
// pkg.version is still the previous release. Prefer the version xyz injects
// and fall back to pkg.version for manual runs.
var version = process.env.VERSION || pkg.version;

var readme_path = path.resolve('./README.md');

var readme_content = fs.readFileSync(readme_path, 'utf8');
var new_readme_content = readme_content.replace(
  /((?:libs|npm)\/ramda[\/@])(\d+\.\d+(?:\.\d+)?)/g,
  function(v, p1, p2) {
    return p1 + version;
  }
);
fs.writeFileSync(readme_path, new_readme_content, { encoding: 'utf8' });

var license_path = path.resolve('./LICENSE.txt');

var license_content = fs.readFileSync(license_path, 'utf8');
var new_license_content = license_content.replace(
  /(Copyright\ \(c\)\ 2013-)(\d{4})/g,
  function(v, p1, p2) {
    return p1 + new Date().getFullYear();
  }
);
fs.writeFileSync(license_path, new_license_content, { encoding: 'utf8' });

// keep ramda version in package-lock.json synced with version being published
var lockfile_path = path.resolve('./package-lock.json');

var lockfile = JSON.parse(fs.readFileSync(lockfile_path, 'utf8'));
lockfile.version = version;
if (lockfile.packages && lockfile.packages['']) {
  lockfile.packages[''].version = version;
}
fs.writeFileSync(lockfile_path, JSON.stringify(lockfile, null, 2) + '\n', { encoding: 'utf8' });
