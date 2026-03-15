const { toggleGroupFeature } = require('./_shared');

module.exports = {
  name: 'antispam',
  async execute(ctx) {
    await toggleGroupFeature(ctx);
  }
};
