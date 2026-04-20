import { util5 } from '../utils/util5'
import { createModel5, type Model5 } from '../models/model5'

export class Service5 {
  readonly index = 5

  compute(x: number): number {
    return util5(x)
  }

  make(id: number): Model5 {
    return createModel5(id, 'service-5')
  }
}

export const service5 = new Service5()
