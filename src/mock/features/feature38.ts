import { service38 } from '../services/service38'
import { service45 } from '../services/service45'

export const feature38 = {
  id: 38,
  run(x: number) {
    return service38.compute(x) + service45.compute(x + 1)
  },
  describe(): string {
    return `feature-38 uses service-38 & service-45`
  },
}
