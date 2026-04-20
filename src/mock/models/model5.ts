export interface Model5 {
  id: number
  name: string
  index: 5
}

export const createModel5 = (id: number, name: string): Model5 => ({
  id,
  name,
  index: 5,
})
