import { chain6Value } from './chain6'

export const chain5Value = 5

export const chain5Fn = (): number => {
  return chain5Value + chain6Value
}
