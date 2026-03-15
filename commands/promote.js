const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'promote',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
