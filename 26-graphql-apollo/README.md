# 26 - GraphQL with Apollo Server

## 🎯 What This Template Does

This template demonstrates building a GraphQL API with Apollo Server and Express.js, providing a flexible alternative to REST with strongly typed schemas.

## 📚 When To Use It

- Complex data relationships
- Mobile apps needing efficient data fetching
- Microservices aggregation
- When clients need flexible queries
- Reducing over-fetching/under-fetching

## 🔧 How It Works Internally

1. **Schema Definition**: Define types and operations
2. **Resolvers**: Implement query/mutation logic
3. **Apollo Server**: Process GraphQL requests
4. **Playground**: Interactive API explorer

## 📦 Installation Steps

```bash
cd 26-graphql-apollo
npm install
npm run dev
# Visit http://localhost:4000/graphql
```

## 📝 Key Concepts

### Schema Definition
```graphql
type User {
  id: ID!
  name: String!
  posts: [Post!]!
}

type Query {
  users: [User!]!
  user(id: ID!): User
}

type Mutation {
  createUser(name: String!): User!
}
```

### Resolvers
```javascript
const resolvers = {
  Query: {
    users: () => db.users.findAll(),
    user: (_, { id }) => db.users.findById(id),
  },
  Mutation: {
    createUser: (_, { name }) => db.users.create({ name }),
  },
};
```

## 🎓 Difficulty Level

**Advanced** - Alternative API paradigm.
