import { service23 } from '../services/service23'
import { service30 } from '../services/service30'

export const feature23 = {
  id: 23,
  run(x: number) {
    return service23.compute(x) + service30.compute(x + 1)
  },
  describe(): string {
    return `feature-23 uses service-23 & service-30`
  },
}
