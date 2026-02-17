require('dotenv').config();
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const express = require('express');
const { typeDefs } = require('./schema');
const { resolvers } = require('./resolvers');

const app = express();
const PORT = process.env.PORT || 4000;

async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(express.json());
  
  app.get('/', (req, res) => {
    res.json({
      message: 'GraphQL Apollo Server',
      playground: '/graphql',
    });
  });

  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => ({
      user: req.headers.authorization,
    }),
  }));

  app.listen(PORT, () => {
    console.log(`🚀 GraphQL server at http://localhost:${PORT}/graphql`);
  });
}

startServer();
