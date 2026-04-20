import { service30 } from '../services/service30'
import { service37 } from '../services/service37'

export const feature30 = {
  id: 30,
  run(x: number) {
    return service30.compute(x) + service37.compute(x + 1)
  },
  describe(): string {
    return `feature-30 uses service-30 & service-37`
  },
}
