const { groupAdminPlaceholder } = require('./_shared');

module.exports = {
  name: 'kick',
  async execute(ctx) {
    await groupAdminPlaceholder(ctx);
  }
};
