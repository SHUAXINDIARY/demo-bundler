import { service8 } from '../services/service8'
import { service15 } from '../services/service15'

export const feature8 = {
  id: 8,
  run(x: number) {
    return service8.compute(x) + service15.compute(x + 1)
  },
  describe(): string {
    return `feature-8 uses service-8 & service-15`
  },
}
