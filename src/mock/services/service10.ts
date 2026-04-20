import { util10 } from '../utils/util10'
import { createModel10, type Model10 } from '../models/model10'

export class Service10 {
  readonly index = 10

  compute(x: number): number {
    return util10(x)
  }

  make(id: number): Model10 {
    return createModel10(id, 'service-10')
  }
}

export const service10 = new Service10()
