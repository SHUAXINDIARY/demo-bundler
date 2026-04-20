import { util1 } from '../utils/util1'
import { createModel1, type Model1 } from '../models/model1'

export class Service1 {
  readonly index = 1

  compute(x: number): number {
    return util1(x)
  }

  make(id: number): Model1 {
    return createModel1(id, 'service-1')
  }
}

export const service1 = new Service1()
