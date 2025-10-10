export default {
  routes: [
    {
      method: 'GET',
      path: '/pages',
      handler: 'page.find',
    },
    {
      method: 'GET',
      path: '/pages/:id',
      handler: 'page.findOne',
    },
  ],
};
