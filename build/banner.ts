import {readFileSync} from 'fs';
import {fileURLToPath} from 'url';
import {dirname, join} from 'path';

const packageJSONPath = join(dirname(fileURLToPath(import.meta.url)), '../package.json');
const packageJSON = JSON.parse(readFileSync(packageJSONPath, 'utf8'));

// The upstream base this fork tracks — fixed, not our own version number.
// The previous version of this banner spliced packageJSON.version (our own,
// e.g. 1.0.2) into a github.com/maplibre/maplibre-gl-js/blob/v{...} URL,
// which only ever pointed at a real tag by coincidence (when our version
// happened to match theirs) and was a dead link the rest of the time.
const UPSTREAM_TAG = 'v4.7.1';

export default
`/**
 * ${packageJSON.name} v${packageJSON.version}
 * A Scoova build of MapLibre GL JS ${UPSTREAM_TAG}, BSD-3-Clause.
 * Upstream license: https://github.com/maplibre/maplibre-gl-js/blob/${UPSTREAM_TAG}/LICENSE.txt
 * This package's license: see LICENSE.txt in this package.
 */`;
