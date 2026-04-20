export interface Model32 {
  id: number
  name: string
  index: 32
}

export const createModel32 = (id: number, name: string): Model32 => ({
  id,
  name,
  index: 32,
})
