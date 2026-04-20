import { service10 } from '../services/service10'
import { service17 } from '../services/service17'

export const feature10 = {
  id: 10,
  run(x: number) {
    return service10.compute(x) + service17.compute(x + 1)
  },
  describe(): string {
    return `feature-10 uses service-10 & service-17`
  },
}
