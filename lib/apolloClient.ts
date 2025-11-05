// lib/apolloClient.ts
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";


const link = new HttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "http://localhost:4200/graphql",
});

// Create the Apollo Client instance
const client = new ApolloClient({
  link: link,
  cache: new InMemoryCache(),
});

export default client;