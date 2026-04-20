import { service33 } from '../services/service33'
import { service40 } from '../services/service40'

export const feature33 = {
  id: 33,
  run(x: number) {
    return service33.compute(x) + service40.compute(x + 1)
  },
  describe(): string {
    return `feature-33 uses service-33 & service-40`
  },
}
