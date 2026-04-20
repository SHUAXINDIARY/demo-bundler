import { util37 } from '../utils/util37'
import { createModel37, type Model37 } from '../models/model37'

export class Service37 {
  readonly index = 37

  compute(x: number): number {
    return util37(x)
  }

  make(id: number): Model37 {
    return createModel37(id, 'service-37')
  }
}

export const service37 = new Service37()
