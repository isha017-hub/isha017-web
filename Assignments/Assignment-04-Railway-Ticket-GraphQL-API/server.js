const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');
const schema = buildSchema(`
  enum SeatClass { SLEEPER AC_3 AC_2 }
  type Train { id: ID!, trainNumber: String!, name: String!, source: String!, destination: String!, availableSeats: Int! }
  type Passenger { id: ID!, name: String!, age: Int!, bookings: [Booking!]! }
  type Booking { pnr: String!, train: Train!, passenger: Passenger!, seatClass: SeatClass!, status: String! }
  input BookingInput { trainId: ID!, passengerId: ID!, seatClass: SeatClass! }
  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: String!): Booking
    passengers: [Passenger!]!
  }
  type Mutation { bookTicket(input: BookingInput!): Booking!, cancelTicket(pnr: String!): Booking! }
`);
const trains = [
  { id:'1', trainNumber:'12001', name:'Shatabdi Express', source:'Delhi', destination:'Lucknow', availableSeats:5 },
  { id:'2', trainNumber:'12555', name:'Gorakhdham Express', source:'Delhi', destination:'Gorakhpur', availableSeats:3 }
];
const passengers = [
  { id:'1', name:'Aarav Sharma', age:22, bookings:[] },
  { id:'2', name:'Meera Singh', age:21, bookings:[] }
];
const bookings = [];
const root = {
  searchTrains: ({source,destination}) => trains.filter(t => t.source.toLowerCase() === source.toLowerCase() && t.destination.toLowerCase() === destination.toLowerCase()),
  bookingByPNR: ({pnr}) => bookings.find(b => b.pnr === pnr) || null,
  passengers: () => passengers,
  bookTicket: ({input}) => {
    const train = trains.find(t => t.id === input.trainId);
    const passenger = passengers.find(p => p.id === input.passengerId);
    if (!train) throw new GraphQLError('Train not found');
    if (!passenger) throw new GraphQLError('Passenger not found');
    if (train.availableSeats <= 0) throw new GraphQLError('No seats available');
    train.availableSeats--;
    const booking = { pnr: `PNR${Date.now()}${bookings.length+1}`, train, passenger, seatClass: input.seatClass, status: 'BOOKED' };
    bookings.push(booking); passenger.bookings.push(booking); return booking;
  },
  cancelTicket: ({pnr}) => {
    const booking = bookings.find(b => b.pnr === pnr);
    if (!booking) throw new GraphQLError('Booking not found');
    if (booking.status === 'CANCELLED') throw new GraphQLError('Booking is already cancelled');
    booking.status = 'CANCELLED'; booking.train.availableSeats++;
    return booking;
  }
};
const app = express();
app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(4000, () => console.log('Railway GraphQL API: http://localhost:4000/graphql'));
