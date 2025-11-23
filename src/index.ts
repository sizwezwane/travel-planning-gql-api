import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema/typeDefs';
import { resolvers } from './resolvers';
import { OpenMeteoAPI } from './datasources/OpenMeteoAPI';

import { ContextValue } from './types';

const server = new ApolloServer<ContextValue>({
  typeDefs,
  resolvers,
});

async function startServer() {
  const { url } = await startStandaloneServer(server, {
    context: async () => {
      const { cache } = server;
      return {
        dataSources: {
          openMeteoAPI: new OpenMeteoAPI({ cache }),
        },
      };
    },
  });
  console.log(`🚀  Server ready at: ${url}`);
}

startServer();