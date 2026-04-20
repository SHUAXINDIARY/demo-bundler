import { service11 } from '../services/service11'
import { service18 } from '../services/service18'

export const feature11 = {
  id: 11,
  run(x: number) {
    return service11.compute(x) + service18.compute(x + 1)
  },
  describe(): string {
    return `feature-11 uses service-11 & service-18`
  },
}
