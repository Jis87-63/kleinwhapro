const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'marcar',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
