const { toggleGroupFeature } = require('./_shared');

module.exports = {
  name: 'antilink',
  async execute(ctx) {
    await toggleGroupFeature(ctx);
  }
};
