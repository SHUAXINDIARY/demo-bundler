import { util6 } from '../utils/util6'
import { createModel6, type Model6 } from '../models/model6'

export class Service6 {
  readonly index = 6

  compute(x: number): number {
    return util6(x)
  }

  make(id: number): Model6 {
    return createModel6(id, 'service-6')
  }
}

export const service6 = new Service6()
