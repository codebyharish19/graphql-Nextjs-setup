import { createSchema, createYoga } from 'graphql-yoga';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

let nextId = 2;
const todos = [
  { id: '1', text: 'Ship GraphQL + Next.js', done: false },
  { id: '2', text: 'Celebrate 🎉', done: false },
];

const typeDefs = /* GraphQL */ `
  type Todo { id: ID!, text: String!, done: Boolean! }
  type Query { hello(name: String = "world"): String!, todos: [Todo!]! }
  type Mutation { addTodo(text: String!): Todo!, toggleTodo(id: ID!): Todo! }
`;

const resolvers = {
  Query: {
    hello: (_: unknown, args: { name?: string }) => `Hello, ${args.name}!`,
    todos: () => todos,
  },
  Mutation: {
    addTodo: (_: unknown, args: { text: string }) => {
      const todo = { id: String(++nextId), text: args.text, done: false };
      todos.push(todo);
      return todo;
    },
    toggleTodo: (_: unknown, args: { id: string }) => {
      const t = todos.find((x) => x.id === args.id);
      if (!t) throw new Error('Todo not found');
      t.done = !t.done;
      return t;
    },
  },
};

// 👇 Give the schema the SAME context type
const schema = createSchema<{ req: NextRequest }>({
  typeDefs,
  resolvers,
});

// 👇 And keep Yoga with the SAME context type
const yoga = createYoga<{ req: NextRequest }>({
  schema,
  graphqlEndpoint: '/api/graphql',
  graphiql: process.env.NODE_ENV !== 'production',
  fetchAPI: { Request, Response },
});

export { yoga as GET, yoga as POST, yoga as OPTIONS };
