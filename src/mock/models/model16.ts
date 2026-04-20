export interface Model16 {
  id: number
  name: string
  index: 16
}

export const createModel16 = (id: number, name: string): Model16 => ({
  id,
  name,
  index: 16,
})
