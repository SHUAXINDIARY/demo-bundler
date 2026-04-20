import { service22 } from '../services/service22'
import { service29 } from '../services/service29'

export const feature22 = {
  id: 22,
  run(x: number) {
    return service22.compute(x) + service29.compute(x + 1)
  },
  describe(): string {
    return `feature-22 uses service-22 & service-29`
  },
}
