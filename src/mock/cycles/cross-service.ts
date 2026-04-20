import { crossModel, type CrossModel } from './cross-model'

export const crossService = {
  build(id: number): CrossModel {
    return crossModel(id, 'from-service')
  },
}

export const describeService = () => 'cross-service'
