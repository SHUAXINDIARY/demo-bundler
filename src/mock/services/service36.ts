import { util36 } from '../utils/util36'
import { createModel36, type Model36 } from '../models/model36'

export class Service36 {
  readonly index = 36

  compute(x: number): number {
    return util36(x)
  }

  make(id: number): Model36 {
    return createModel36(id, 'service-36')
  }
}

export const service36 = new Service36()
