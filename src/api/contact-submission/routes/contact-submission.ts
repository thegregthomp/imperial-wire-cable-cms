export default {
  routes: [
    {
      method: 'GET',
      path: '/contact-submissions',
      handler: 'contact-submission.find',
    },
    {
      method: 'GET',
      path: '/contact-submissions/:id',
      handler: 'contact-submission.findOne',
    },
  ],
};
