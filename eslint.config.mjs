import { defineConfig, globalIgnores } from 'eslint/config';

import common from './index.mjs';

export default defineConfig([
  globalIgnores(['node_modules']),
  {
    files: ['**/*.mjs'],
    extends: [common],
    rules: {
      // './index.mjs' can't be shortened to '.' in native ES modules
      'import-x/no-useless-path-segments': 'off',
      // plugins & presets are used via their default exports
      'import-x/no-named-as-default-member': 'off',
    },
  },
]);
