const { toggleGroupFeature } = require('./_shared');

module.exports = {
  name: 'antimidia',
  async execute(ctx) {
    await toggleGroupFeature(ctx);
  }
};
