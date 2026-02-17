// Users seed data
module.exports = {
  collection: 'users',
  data: [
    {
      id: 1,
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      active: true,
    },
    {
      id: 2,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'user',
      active: true,
    },
    {
      id: 3,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'user',
      active: true,
    },
    {
      id: 4,
      name: 'Bob Wilson',
      email: 'bob@example.com',
      role: 'moderator',
      active: false,
    },
  ],
};
