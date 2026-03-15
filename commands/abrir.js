const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'abrir',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
