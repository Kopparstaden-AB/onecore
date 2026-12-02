import config from '@src/common/config'
import { connectKnex } from '@src/adapters/db'
import { migrateContactsDb } from '@src/adapters/xpand/backend'
import { requireContactsTestDb } from '../../db-support'

requireContactsTestDb()

describe(migrateContactsDb, () => {
  it('applies migrations and is idempotent', async () => {
    await expect(
      migrateContactsDb(config.contactsDatabase)
    ).resolves.toBeUndefined()
    await expect(
      migrateContactsDb(config.contactsDatabase)
    ).resolves.toBeUndefined()

    const db = connectKnex(config.contactsDatabase)
    try {
      // The second run must find nothing left to apply.
      const [, pending] = await db.migrate.latest({
        // directory: `${__dirname}/../../../migrations`,
        loadExtensions: ['.cjs'],
        // tableName: 'knex_migrations',
      })
      expect(pending).toEqual([])
    } finally {
      await db.destroy()
    }
  })
})
