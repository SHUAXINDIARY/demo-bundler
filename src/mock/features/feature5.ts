import { service5 } from '../services/service5'
import { service12 } from '../services/service12'

export const feature5 = {
  id: 5,
  run(x: number) {
    return service5.compute(x) + service12.compute(x + 1)
  },
  describe(): string {
    return `feature-5 uses service-5 & service-12`
  },
}
