import { service15 } from '../services/service15'
import { service22 } from '../services/service22'

export const feature15 = {
  id: 15,
  run(x: number) {
    return service15.compute(x) + service22.compute(x + 1)
  },
  describe(): string {
    return `feature-15 uses service-15 & service-22`
  },
}
