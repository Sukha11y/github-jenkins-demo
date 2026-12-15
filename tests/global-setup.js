const { levelSetup } = require("@level-ci/a11y-playwright");

module.exports = async function globalSetup() {
  levelSetup({
    reportPath: "./level-ci-reports",
  });
};
