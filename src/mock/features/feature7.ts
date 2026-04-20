import { service7 } from '../services/service7'
import { service14 } from '../services/service14'

export const feature7 = {
  id: 7,
  run(x: number) {
    return service7.compute(x) + service14.compute(x + 1)
  },
  describe(): string {
    return `feature-7 uses service-7 & service-14`
  },
}
