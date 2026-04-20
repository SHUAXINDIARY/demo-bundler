import { service0 } from '../services/service0'
import { service7 } from '../services/service7'

export const feature0 = {
  id: 0,
  run(x: number) {
    return service0.compute(x) + service7.compute(x + 1)
  },
  describe(): string {
    return `feature-0 uses service-0 & service-7`
  },
}
