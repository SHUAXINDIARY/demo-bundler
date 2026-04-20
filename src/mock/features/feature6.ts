import { service6 } from '../services/service6'
import { service13 } from '../services/service13'

export const feature6 = {
  id: 6,
  run(x: number) {
    return service6.compute(x) + service13.compute(x + 1)
  },
  describe(): string {
    return `feature-6 uses service-6 & service-13`
  },
}
