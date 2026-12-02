import makeApp from './app'
import config from './common/config'
import { logger } from '@onecore/utilities'
import { makeAppContext } from './context'

const main = async () => {
  const appContext = makeAppContext(config)

  await appContext.infrastructure.migrate()

  const app = makeApp(appContext)

  const PORT = config.port || 5093
  app.listen(PORT, () => {
    logger.info(`listening on http://localhost:${PORT}`)
  })
}

main().catch((err: unknown) => {
  logger.error({ err }, 'startup.failed')
  process.exitCode = 1
})
