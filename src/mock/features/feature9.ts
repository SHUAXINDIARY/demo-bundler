import { service9 } from '../services/service9'
import { service16 } from '../services/service16'

export const feature9 = {
  id: 9,
  run(x: number) {
    return service9.compute(x) + service16.compute(x + 1)
  },
  describe(): string {
    return `feature-9 uses service-9 & service-16`
  },
}
