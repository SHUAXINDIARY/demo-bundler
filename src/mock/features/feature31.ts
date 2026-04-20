import { service31 } from '../services/service31'
import { service38 } from '../services/service38'

export const feature31 = {
  id: 31,
  run(x: number) {
    return service31.compute(x) + service38.compute(x + 1)
  },
  describe(): string {
    return `feature-31 uses service-31 & service-38`
  },
}
