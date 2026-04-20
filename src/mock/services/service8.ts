import { util8 } from '../utils/util8'
import { createModel8, type Model8 } from '../models/model8'

export class Service8 {
  readonly index = 8

  compute(x: number): number {
    return util8(x)
  }

  make(id: number): Model8 {
    return createModel8(id, 'service-8')
  }
}

export const service8 = new Service8()
