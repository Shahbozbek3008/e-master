const { withAppBuildGradle } = require('expo/config-plugins');

const MARKER = 'CMAKE_OBJECT_PATH_MAX';

const block = (dir, objectPathMax) => `
    defaultConfig {
        externalNativeBuild {
            cmake {
                arguments "-D${MARKER}=${objectPathMax}"
            }
        }
    }
    externalNativeBuild {
        cmake {
            buildStagingDirectory = file("${dir}")
        }
    }
`;

module.exports = function withShortCxxPath(config, { dir = 'C:/cxx/eusta', objectPathMax = 240 } = {}) {
  return withAppBuildGradle(config, (mod) => {
    if (process.platform !== 'win32' || mod.modResults.contents.includes(MARKER)) return mod;
    mod.modResults.contents = mod.modResults.contents
      .replace(/\n\s*externalNativeBuild \{\n\s*cmake \{\n\s*buildStagingDirectory = file\("[^"]*"\)\n\s*\}\n\s*\}\n/, '\n')
      .replace(/android\s*\{\n/, (match) => `${match}${block(dir, objectPathMax)}`);
    return mod;
  });
};
