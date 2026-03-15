const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'membros',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
