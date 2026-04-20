import { describeService } from './cross-service'

export interface CrossModel {
  id: number
  source: string
  tag: string
}

export const crossModel = (id: number, source: string): CrossModel => ({
  id,
  source,
  tag: describeService(),
})
