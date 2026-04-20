import { service25 } from '../services/service25'
import { service32 } from '../services/service32'

export const feature25 = {
  id: 25,
  run(x: number) {
    return service25.compute(x) + service32.compute(x + 1)
  },
  describe(): string {
    return `feature-25 uses service-25 & service-32`
  },
}
