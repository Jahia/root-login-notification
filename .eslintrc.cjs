// @jahia/eslint-config parses with @babel/eslint-parser, which needs the React preset.
const babelPresetReact = require.resolve('@babel/preset-react', {paths: [require.resolve('@jahia/eslint-config')]});

module.exports = {
    extends: ['@jahia/eslint-config'],
    parserOptions: {
        requireConfigFile: false,
        babelOptions: {
            presets: [babelPresetReact]
        }
    },
    rules: {
        'react/prop-types': 'off'
    }
};
