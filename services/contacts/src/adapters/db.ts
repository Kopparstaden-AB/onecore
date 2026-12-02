import knex, { Knex } from 'knex'
import { KnexConnectionParameters, makeKnexResource } from '@onecore/utilities'
import { logger } from '@onecore/utilities'

/**
 * Plain, one-shot Knex instance rather than the app's Resource wrapper: a
 * Resource whose init() throws skips its own finally (the failed one's
 * forever-retrying heal timer keeps the process alive), and a healthcheck blip
 * would call knex.destroy() out from under a running transaction. Neither is
 * appropriate for code that runs once (scripts, startup migrations) and
 * destroys the connection itself.
 */
export const connectKnex = (params: KnexConnectionParameters): Knex =>
  knex({
    client: 'mssql',
    connection: {
      host: params.host,
      user: params.user,
      password: params.password,
      port: Number(params.port),
      database: params.database,
    },
    pool: { min: 1, max: 5 },
  })

/**
 * Creates a Knex database client resource for the contacts service's own
 * database, using the defaults for pool, healthcheck and heal settings
 * from @onecore/utilities.
 */
export const contactsDbClient = (config: KnexConnectionParameters) => {
  return makeKnexResource({
    name: 'contacts-db',
    logger: logger,
    config,
  })
}
