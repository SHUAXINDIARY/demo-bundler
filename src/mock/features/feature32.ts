import { service32 } from '../services/service32'
import { service39 } from '../services/service39'

export const feature32 = {
  id: 32,
  run(x: number) {
    return service32.compute(x) + service39.compute(x + 1)
  },
  describe(): string {
    return `feature-32 uses service-32 & service-39`
  },
}
