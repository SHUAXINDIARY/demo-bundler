export interface Model3 {
  id: number
  name: string
  index: 3
}

export const createModel3 = (id: number, name: string): Model3 => ({
  id,
  name,
  index: 3,
})
