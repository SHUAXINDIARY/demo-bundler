import { util25 } from '../utils/util25'
import { createModel25, type Model25 } from '../models/model25'

export class Service25 {
  readonly index = 25

  compute(x: number): number {
    return util25(x)
  }

  make(id: number): Model25 {
    return createModel25(id, 'service-25')
  }
}

export const service25 = new Service25()
