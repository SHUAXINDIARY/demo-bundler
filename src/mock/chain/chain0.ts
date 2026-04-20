import { chain1Value } from './chain1'

export const chain0Value = 0

export const chain0Fn = (): number => {
  return chain0Value + chain1Value
}
