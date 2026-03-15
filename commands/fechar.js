const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'fechar',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
