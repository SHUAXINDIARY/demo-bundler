import { util3 } from '../utils/util3'
import { createModel3, type Model3 } from '../models/model3'

export class Service3 {
  readonly index = 3

  compute(x: number): number {
    return util3(x)
  }

  make(id: number): Model3 {
    return createModel3(id, 'service-3')
  }
}

export const service3 = new Service3()
