import { service14 } from '../services/service14'
import { service21 } from '../services/service21'

export const feature14 = {
  id: 14,
  run(x: number) {
    return service14.compute(x) + service21.compute(x + 1)
  },
  describe(): string {
    return `feature-14 uses service-14 & service-21`
  },
}
