import { service18 } from '../services/service18'
import { service25 } from '../services/service25'

export const feature18 = {
  id: 18,
  run(x: number) {
    return service18.compute(x) + service25.compute(x + 1)
  },
  describe(): string {
    return `feature-18 uses service-18 & service-25`
  },
}
