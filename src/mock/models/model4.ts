export interface Model4 {
  id: number
  name: string
  index: 4
}

export const createModel4 = (id: number, name: string): Model4 => ({
  id,
  name,
  index: 4,
})
