const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const PINNED = /^react(\/.*)?$/;
const defaultResolve = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (PINNED.test(moduleName)) {
    return { type: 'sourceFile', filePath: require.resolve(moduleName, { paths: [__dirname] }) };
  }
  return (defaultResolve ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;
