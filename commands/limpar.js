const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'limpar',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
