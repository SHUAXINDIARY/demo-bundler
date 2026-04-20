import { util2 } from '../utils/util2'
import { createModel2, type Model2 } from '../models/model2'

export class Service2 {
  readonly index = 2

  compute(x: number): number {
    return util2(x)
  }

  make(id: number): Model2 {
    return createModel2(id, 'service-2')
  }
}

export const service2 = new Service2()
