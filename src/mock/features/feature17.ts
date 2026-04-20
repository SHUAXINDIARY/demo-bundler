import { service17 } from '../services/service17'
import { service24 } from '../services/service24'

export const feature17 = {
  id: 17,
  run(x: number) {
    return service17.compute(x) + service24.compute(x + 1)
  },
  describe(): string {
    return `feature-17 uses service-17 & service-24`
  },
}
