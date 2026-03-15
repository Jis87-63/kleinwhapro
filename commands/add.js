const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'add',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
