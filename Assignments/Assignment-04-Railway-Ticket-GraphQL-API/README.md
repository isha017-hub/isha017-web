# Assignment 04 — Railway Ticket Booking GraphQL API
Run `npm install` and `npm start`, then open `http://localhost:4000/graphql`.
Sample query:
```graphql
{ searchTrains(source: "Delhi", destination: "Lucknow") { id trainNumber name availableSeats } }
```
Sample booking mutation:
```graphql
mutation {
  bookTicket(input: { trainId: "1", passengerId: "1", seatClass: AC_3 }) {
    pnr status seatClass train { name } passenger { name }
  }
}
```
This is an in-memory educational demo; data resets when the server restarts.
