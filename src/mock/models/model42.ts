export interface Model42 {
  id: number
  name: string
  index: 42
}

export const createModel42 = (id: number, name: string): Model42 => ({
  id,
  name,
  index: 42,
})
