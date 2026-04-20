import { chain12Value } from './chain12'

export const chain11Value = 11

export const chain11Fn = (): number => {
  return chain11Value + chain12Value
}
