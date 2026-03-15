const { toggleGroupFeature } = require('./_shared');

module.exports = {
  name: 'antiaudio',
  async execute(ctx) {
    await toggleGroupFeature(ctx);
  }
};
