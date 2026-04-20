export interface Model10 {
  id: number
  name: string
  index: 10
}

export const createModel10 = (id: number, name: string): Model10 => ({
  id,
  name,
  index: 10,
})
