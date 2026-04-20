import { chain11Value } from './chain11'

export const chain10Value = 10

export const chain10Fn = (): number => {
  return chain10Value + chain11Value
}
