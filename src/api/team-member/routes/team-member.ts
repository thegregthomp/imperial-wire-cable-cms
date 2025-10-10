export default {
  routes: [
    {
      method: 'GET',
      path: '/team-members',
      handler: 'team-member.find',
    },
    {
      method: 'GET',
      path: '/team-members/:id',
      handler: 'team-member.findOne',
    },
  ],
};
