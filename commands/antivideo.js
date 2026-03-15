const { toggleGroupFeature } = require('./_shared');

module.exports = {
  name: 'antivideo',
  async execute(ctx) {
    await toggleGroupFeature(ctx);
  }
};
