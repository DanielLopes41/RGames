import { makeExpireRentsUseCase } from '../infra/http/factories/make-expire-rents-use-case.js'

import cron from 'node-cron'

const expireRentsUseCase = makeExpireRentsUseCase()
// Schedules the expiration job to run every day at midnight (00:00)
cron.schedule('0 0 * * *', async () => {
  await expireRentsUseCase.execute()
})
