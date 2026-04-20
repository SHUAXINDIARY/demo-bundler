import { util58 } from '../utils/util58'
import { createModel8, type Model8 } from '../models/model8'

export class Service58 {
  readonly index = 58

  compute(x: number): number {
    return util58(x)
  }

  make(id: number): Model8 {
    return createModel8(id, 'service-58')
  }
}

export const service58 = new Service58()
