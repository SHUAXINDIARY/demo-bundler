import { service20 } from '../services/service20'
import { service27 } from '../services/service27'

export const feature20 = {
  id: 20,
  run(x: number) {
    return service20.compute(x) + service27.compute(x + 1)
  },
  describe(): string {
    return `feature-20 uses service-20 & service-27`
  },
}
