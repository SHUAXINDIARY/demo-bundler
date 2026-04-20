import { service36 } from '../services/service36'
import { service43 } from '../services/service43'

export const feature36 = {
  id: 36,
  run(x: number) {
    return service36.compute(x) + service43.compute(x + 1)
  },
  describe(): string {
    return `feature-36 uses service-36 & service-43`
  },
}
