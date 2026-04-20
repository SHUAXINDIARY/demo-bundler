import { service34 } from '../services/service34'
import { service41 } from '../services/service41'

export const feature34 = {
  id: 34,
  run(x: number) {
    return service34.compute(x) + service41.compute(x + 1)
  },
  describe(): string {
    return `feature-34 uses service-34 & service-41`
  },
}
