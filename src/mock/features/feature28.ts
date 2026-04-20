import { service28 } from '../services/service28'
import { service35 } from '../services/service35'

export const feature28 = {
  id: 28,
  run(x: number) {
    return service28.compute(x) + service35.compute(x + 1)
  },
  describe(): string {
    return `feature-28 uses service-28 & service-35`
  },
}
