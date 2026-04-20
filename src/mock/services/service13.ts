import { util13 } from '../utils/util13'
import { createModel13, type Model13 } from '../models/model13'

export class Service13 {
  readonly index = 13

  compute(x: number): number {
    return util13(x)
  }

  make(id: number): Model13 {
    return createModel13(id, 'service-13')
  }
}

export const service13 = new Service13()
