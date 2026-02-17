// Mock database
let users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date().toISOString() },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date().toISOString() },
];

let posts = [
  { id: '1', title: 'First Post', content: 'Hello World', authorId: '1', createdAt: new Date().toISOString() },
  { id: '2', title: 'GraphQL Guide', content: 'Learn GraphQL', authorId: '2', createdAt: new Date().toISOString() },
];

let comments = [
  { id: '1', text: 'Great post!', postId: '1', authorId: '2', createdAt: new Date().toISOString() },
];

const resolvers = {
  Query: {
    users: () => users,
    user: (_, { id }) => users.find(u => u.id === id),
    posts: () => posts,
    post: (_, { id }) => posts.find(p => p.id === id),
  },

  Mutation: {
    createUser: (_, { name, email }) => {
      const user = { id: String(users.length + 1), name, email, createdAt: new Date().toISOString() };
      users.push(user);
      return user;
    },
    createPost: (_, { title, content, authorId }) => {
      const post = { id: String(posts.length + 1), title, content, authorId, createdAt: new Date().toISOString() };
      posts.push(post);
      return post;
    },
    createComment: (_, { text, postId, authorId }) => {
      const comment = { id: String(comments.length + 1), text, postId, authorId, createdAt: new Date().toISOString() };
      comments.push(comment);
      return comment;
    },
    updateUser: (_, { id, name, email }) => {
      const index = users.findIndex(u => u.id === id);
      if (index === -1) return null;
      if (name) users[index].name = name;
      if (email) users[index].email = email;
      return users[index];
    },
    deletePost: (_, { id }) => {
      const index = posts.findIndex(p => p.id === id);
      if (index === -1) return false;
      posts.splice(index, 1);
      return true;
    },
  },

  User: {
    posts: (parent) => posts.filter(p => p.authorId === parent.id),
  },

  Post: {
    author: (parent) => users.find(u => u.id === parent.authorId),
    comments: (parent) => comments.filter(c => c.postId === parent.id),
  },

  Comment: {
    author: (parent) => users.find(u => u.id === parent.authorId),
    post: (parent) => posts.find(p => p.id === parent.postId),
  },
};

module.exports = { resolvers };
