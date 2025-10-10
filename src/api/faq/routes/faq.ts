export default {
  routes: [
    {
      method: 'GET',
      path: '/faqs',
      handler: 'faq.find',
    },
    {
      method: 'GET',
      path: '/faqs/:id',
      handler: 'faq.findOne',
    },
  ],
};
