import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from "@apollo/client";

const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "http://localhost:4200/graphql",
});

const authLink = new ApolloLink((operation, forward) => {
  let token: string | null = null;
  try {
    const stored = localStorage.getItem("spacesign_auth");
    if (stored) {
      const data = JSON.parse(stored);
      token = data.token;
    }
  } catch {
    // ignore
  }

  operation.setContext({
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  return forward(operation);
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
