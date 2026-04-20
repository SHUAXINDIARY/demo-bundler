import { util4 } from '../utils/util4'
import { createModel4, type Model4 } from '../models/model4'

export class Service4 {
  readonly index = 4

  compute(x: number): number {
    return util4(x)
  }

  make(id: number): Model4 {
    return createModel4(id, 'service-4')
  }
}

export const service4 = new Service4()
