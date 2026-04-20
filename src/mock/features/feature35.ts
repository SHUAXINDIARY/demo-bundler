import { service35 } from '../services/service35'
import { service42 } from '../services/service42'

export const feature35 = {
  id: 35,
  run(x: number) {
    return service35.compute(x) + service42.compute(x + 1)
  },
  describe(): string {
    return `feature-35 uses service-35 & service-42`
  },
}
