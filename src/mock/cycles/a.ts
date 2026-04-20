import { b, B_VALUE } from './b'

export const A_VALUE = 'A'

export const a = (): string => {
  // 首屏 import 时 B_VALUE 可能未初始化（TDZ / undefined）
  return A_VALUE + ':' + B_VALUE
}

export const callB = () => b()
