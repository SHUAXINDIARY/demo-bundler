export interface Model8 {
  id: number
  name: string
  index: 8
}

export const createModel8 = (id: number, name: string): Model8 => ({
  id,
  name,
  index: 8,
})
