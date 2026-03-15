const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'admins',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
