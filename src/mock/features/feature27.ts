import { service27 } from '../services/service27'
import { service34 } from '../services/service34'

export const feature27 = {
  id: 27,
  run(x: number) {
    return service27.compute(x) + service34.compute(x + 1)
  },
  describe(): string {
    return `feature-27 uses service-27 & service-34`
  },
}
