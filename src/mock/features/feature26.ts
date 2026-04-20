import { service26 } from '../services/service26'
import { service33 } from '../services/service33'

export const feature26 = {
  id: 26,
  run(x: number) {
    return service26.compute(x) + service33.compute(x + 1)
  },
  describe(): string {
    return `feature-26 uses service-26 & service-33`
  },
}
