import { service13 } from '../services/service13'
import { service20 } from '../services/service20'

export const feature13 = {
  id: 13,
  run(x: number) {
    return service13.compute(x) + service20.compute(x + 1)
  },
  describe(): string {
    return `feature-13 uses service-13 & service-20`
  },
}
