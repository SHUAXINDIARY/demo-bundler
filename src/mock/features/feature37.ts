import { service37 } from '../services/service37'
import { service44 } from '../services/service44'

export const feature37 = {
  id: 37,
  run(x: number) {
    return service37.compute(x) + service44.compute(x + 1)
  },
  describe(): string {
    return `feature-37 uses service-37 & service-44`
  },
}
