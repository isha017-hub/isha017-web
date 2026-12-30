const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Student { id: ID!, name: String!, course: String! }
  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }
`);

const students = [
  { id: '1', name: 'Aarav', course: 'CSE' },
  { id: '2', name: 'Meera', course: 'IT' }
];

const root = {
  hello: () => 'Hello GraphQL!',
  students: () => students,
  student: ({ id }) => students.find(s => s.id === id) || null
};

const app = express();
app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(4000, () => console.log('GraphQL: http://localhost:4000/graphql'));
