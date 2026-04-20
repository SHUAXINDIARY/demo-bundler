export interface Model20 {
  id: number
  name: string
  index: 20
}

export const createModel20 = (id: number, name: string): Model20 => ({
  id,
  name,
  index: 20,
})
