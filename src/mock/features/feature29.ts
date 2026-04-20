import { service29 } from '../services/service29'
import { service36 } from '../services/service36'

export const feature29 = {
  id: 29,
  run(x: number) {
    return service29.compute(x) + service36.compute(x + 1)
  },
  describe(): string {
    return `feature-29 uses service-29 & service-36`
  },
}
