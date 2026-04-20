import { service1 } from '../services/service1'
import { service8 } from '../services/service8'

export const feature1 = {
  id: 1,
  run(x: number) {
    return service1.compute(x) + service8.compute(x + 1)
  },
  describe(): string {
    return `feature-1 uses service-1 & service-8`
  },
}
