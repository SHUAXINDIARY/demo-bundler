import { x } from './x'
export const Z = 'Z'
export const z = () => 'z->' + (typeof x === 'function' ? 'x-ok' : 'x-TDZ')
