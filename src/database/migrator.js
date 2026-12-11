import { createRequire } from 'node:module';
import { Sequelize } from 'sequelize';
import { SequelizeStorage, Umzug } from 'umzug';
import connection from './index.js';

const require = createRequire(import.meta.url);

const umzug = new Umzug({
  migrations: {
    glob: 'src/database/migrations/*.cjs',

    resolve: ({ name, path, context }) => {
      const migration = require(path);

      return {
        name,
        up: async () => migration.up(context, Sequelize),
        down: async () => migration.down(context, Sequelize),
      };
    },
  },

  context: connection.getQueryInterface(),

  storage: new SequelizeStorage({
    sequelize: connection,
    modelName: 'SequelizeMeta',
    tableName: 'sequelizemeta',
  }),

  logger: console,
});

try {
  await umzug.runAsCLI();
} finally {
  await connection.close();
}
