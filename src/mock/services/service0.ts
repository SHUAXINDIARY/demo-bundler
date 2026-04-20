import { util0 } from '../utils/util0'
import { createModel0, type Model0 } from '../models/model0'

export class Service0 {
  readonly index = 0

  compute(x: number): number {
    return util0(x)
  }

  make(id: number): Model0 {
    return createModel0(id, 'service-0')
  }
}

export const service0 = new Service0()
