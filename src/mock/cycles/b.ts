import { a, A_VALUE } from './a'

export const B_VALUE = 'B'

export const b = (): string => {
  return B_VALUE + ':' + A_VALUE
}

export const callA = () => a()
