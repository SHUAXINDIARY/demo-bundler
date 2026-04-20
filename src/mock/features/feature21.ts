import { service21 } from '../services/service21'
import { service28 } from '../services/service28'

export const feature21 = {
  id: 21,
  run(x: number) {
    return service21.compute(x) + service28.compute(x + 1)
  },
  describe(): string {
    return `feature-21 uses service-21 & service-28`
  },
}
