import { service12 } from '../services/service12'
import { service19 } from '../services/service19'

export const feature12 = {
  id: 12,
  run(x: number) {
    return service12.compute(x) + service19.compute(x + 1)
  },
  describe(): string {
    return `feature-12 uses service-12 & service-19`
  },
}
