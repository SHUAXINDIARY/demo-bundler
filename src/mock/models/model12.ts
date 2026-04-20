export interface Model12 {
  id: number
  name: string
  index: 12
}

export const createModel12 = (id: number, name: string): Model12 => ({
  id,
  name,
  index: 12,
})
