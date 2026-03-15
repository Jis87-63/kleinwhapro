const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'demote',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
