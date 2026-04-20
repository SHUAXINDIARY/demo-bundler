import { chain2Value } from './chain2'

export const chain1Value = 1

export const chain1Fn = (): number => {
  return chain1Value + chain2Value
}
