export interface Model9 {
  id: number
  name: string
  index: 9
}

export const createModel9 = (id: number, name: string): Model9 => ({
  id,
  name,
  index: 9,
})
