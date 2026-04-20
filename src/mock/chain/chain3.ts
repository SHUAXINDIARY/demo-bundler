import { chain4Value } from './chain4'

export const chain3Value = 3

export const chain3Fn = (): number => {
  return chain3Value + chain4Value
}
