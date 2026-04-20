import { service19 } from '../services/service19'
import { service26 } from '../services/service26'

export const feature19 = {
  id: 19,
  run(x: number) {
    return service19.compute(x) + service26.compute(x + 1)
  },
  describe(): string {
    return `feature-19 uses service-19 & service-26`
  },
}
