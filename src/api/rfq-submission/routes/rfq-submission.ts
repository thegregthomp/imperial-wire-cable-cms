export default {
  routes: [
    {
      method: 'GET',
      path: '/rfq-submissions',
      handler: 'rfq-submission.find',
    },
    {
      method: 'GET',
      path: '/rfq-submissions/:id',
      handler: 'rfq-submission.findOne',
    },
  ],
};
