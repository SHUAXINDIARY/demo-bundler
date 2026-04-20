export interface Model1 {
  id: number
  name: string
  index: 1
}

export const createModel1 = (id: number, name: string): Model1 => ({
  id,
  name,
  index: 1,
})
