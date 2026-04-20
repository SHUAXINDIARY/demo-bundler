import { service16 } from '../services/service16'
import { service23 } from '../services/service23'

export const feature16 = {
  id: 16,
  run(x: number) {
    return service16.compute(x) + service23.compute(x + 1)
  },
  describe(): string {
    return `feature-16 uses service-16 & service-23`
  },
}
