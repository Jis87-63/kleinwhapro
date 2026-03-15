const { toggleGroupFeature } = require('./_shared');

module.exports = {
  name: 'antifake',
  async execute(ctx) {
    await toggleGroupFeature(ctx);
  }
};
