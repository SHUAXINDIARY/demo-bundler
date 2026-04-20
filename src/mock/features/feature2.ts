import { service2 } from '../services/service2'
import { service9 } from '../services/service9'

export const feature2 = {
  id: 2,
  run(x: number) {
    return service2.compute(x) + service9.compute(x + 1)
  },
  describe(): string {
    return `feature-2 uses service-2 & service-9`
  },
}
