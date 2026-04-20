export interface Model2 {
  id: number
  name: string
  index: 2
}

export const createModel2 = (id: number, name: string): Model2 => ({
  id,
  name,
  index: 2,
})
