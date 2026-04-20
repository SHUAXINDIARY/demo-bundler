export interface Model7 {
  id: number
  name: string
  index: 7
}

export const createModel7 = (id: number, name: string): Model7 => ({
  id,
  name,
  index: 7,
})
