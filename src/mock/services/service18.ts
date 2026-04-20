import { util18 } from '../utils/util18'
import { createModel18, type Model18 } from '../models/model18'

export class Service18 {
  readonly index = 18

  compute(x: number): number {
    return util18(x)
  }

  make(id: number): Model18 {
    return createModel18(id, 'service-18')
  }
}

export const service18 = new Service18()
