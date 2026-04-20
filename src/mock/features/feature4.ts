import { service4 } from '../services/service4'
import { service11 } from '../services/service11'

export const feature4 = {
  id: 4,
  run(x: number) {
    return service4.compute(x) + service11.compute(x + 1)
  },
  describe(): string {
    return `feature-4 uses service-4 & service-11`
  },
}
