import { util21 } from '../utils/util21'
import { createModel21, type Model21 } from '../models/model21'

export class Service21 {
  readonly index = 21

  compute(x: number): number {
    return util21(x)
  }

  make(id: number): Model21 {
    return createModel21(id, 'service-21')
  }
}

export const service21 = new Service21()
