import { GraphQLClient } from "graphql-request";

// TODO: replace with your actual GraphQL API endpoint
const client = new GraphQLClient("https://hellos.leftnote.com/graphql/");

export async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  return client.request<T>(query, variables);
}
