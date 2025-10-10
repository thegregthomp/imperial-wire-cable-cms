export default {
  routes: [
    {
      method: 'GET',
      path: '/industries',
      handler: 'industry.find',
    },
    {
      method: 'GET',
      path: '/industries/:id',
      handler: 'industry.findOne',
    },
  ],
};
