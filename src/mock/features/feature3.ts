import { service3 } from '../services/service3'
import { service10 } from '../services/service10'

export const feature3 = {
  id: 3,
  run(x: number) {
    return service3.compute(x) + service10.compute(x + 1)
  },
  describe(): string {
    return `feature-3 uses service-3 & service-10`
  },
}
