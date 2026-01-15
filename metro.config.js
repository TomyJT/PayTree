const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
  resolver: {
    // mantenemos svg fuera de los assets (para que lo procese el transformer)
    // y agregamos webp como asset válido
    assetExts: defaultConfig.resolver.assetExts
      .filter(ext => ext !== 'svg')
      .concat(['webp']),
    sourceExts: [...defaultConfig.resolver.sourceExts, 'svg'],
  },
};

module.exports = mergeConfig(defaultConfig, config);
