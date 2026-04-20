import { chain3Value } from './chain3'

export const chain2Value = 2

export const chain2Fn = (): number => {
  return chain2Value + chain3Value
}
