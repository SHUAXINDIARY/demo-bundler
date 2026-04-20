import { service24 } from '../services/service24'
import { service31 } from '../services/service31'

export const feature24 = {
  id: 24,
  run(x: number) {
    return service24.compute(x) + service31.compute(x + 1)
  },
  describe(): string {
    return `feature-24 uses service-24 & service-31`
  },
}
