module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['module-resolver', {
      root: ['./src'],
      alias: {
        '@': './src',
      },
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
    }],
    '@babel/plugin-transform-export-namespace-from',
    'react-native-worklets/plugin'
  ],
  env: {
    production: {
      plugins: ['react-native-paper/babel'],
    },
  },
};