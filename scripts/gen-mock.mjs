// 批量生成 mock 模块 & 循环依赖用例
// 运行：node scripts/gen-mock.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..', 'src', 'mock')

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}

// ========= 1. 大量 utils 模块（80 个） =========
// 每个 util 都互相引用前一个，形成链式依赖（非环）
const UTIL_COUNT = 80
for (let i = 0; i < UTIL_COUNT; i++) {
  const prev = i === 0 ? null : `./util${i - 1}`
  const lines = [
    prev ? `import { util${i - 1} } from '${prev}'` : '',
    '',
    `export const util${i} = (x: number): number => {`,
    prev ? `  return util${i - 1}(x) + ${i}` : `  return x + ${i}`,
    '}',
    '',
    `export const UTIL_NAME_${i} = 'util-${i}'`,
    '',
  ]
  write(join(ROOT, 'utils', `util${i}.ts`), lines.join('\n'))
}
// utils 桶文件
{
  const lines = []
  for (let i = 0; i < UTIL_COUNT; i++) {
    lines.push(`export * from './util${i}'`)
  }
  write(join(ROOT, 'utils', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 2. 大量 models（50 个） =========
const MODEL_COUNT = 50
for (let i = 0; i < MODEL_COUNT; i++) {
  const content = `export interface Model${i} {
  id: number
  name: string
  index: ${i}
}

export const createModel${i} = (id: number, name: string): Model${i} => ({
  id,
  name,
  index: ${i},
})
`
  write(join(ROOT, 'models', `model${i}.ts`), content)
}
{
  const lines = []
  for (let i = 0; i < MODEL_COUNT; i++) {
    lines.push(`export * from './model${i}'`)
  }
  write(join(ROOT, 'models', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 3. 大量 services（60 个） =========
// services 依赖 utils + models，形成扇出依赖
const SERVICE_COUNT = 60
for (let i = 0; i < SERVICE_COUNT; i++) {
  const utilIdx = i % UTIL_COUNT
  const modelIdx = i % MODEL_COUNT
  const content = `import { util${utilIdx} } from '../utils/util${utilIdx}'
import { createModel${modelIdx}, type Model${modelIdx} } from '../models/model${modelIdx}'

export class Service${i} {
  readonly index = ${i}

  compute(x: number): number {
    return util${utilIdx}(x)
  }

  make(id: number): Model${modelIdx} {
    return createModel${modelIdx}(id, 'service-${i}')
  }
}

export const service${i} = new Service${i}()
`
  write(join(ROOT, 'services', `service${i}.ts`), content)
}
{
  const lines = []
  for (let i = 0; i < SERVICE_COUNT; i++) {
    lines.push(`export * from './service${i}'`)
  }
  write(join(ROOT, 'services', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 4. 大量 features（40 个） =========
// features 聚合 services
const FEATURE_COUNT = 40
for (let i = 0; i < FEATURE_COUNT; i++) {
  const sA = i % SERVICE_COUNT
  const sB = (i + 7) % SERVICE_COUNT
  const content = `import { service${sA} } from '../services/service${sA}'
import { service${sB} } from '../services/service${sB}'

export const feature${i} = {
  id: ${i},
  run(x: number) {
    return service${sA}.compute(x) + service${sB}.compute(x + 1)
  },
  describe(): string {
    return \`feature-${i} uses service-${sA} & service-${sB}\`
  },
}
`
  write(join(ROOT, 'features', `feature${i}.ts`), content)
}
{
  const lines = []
  for (let i = 0; i < FEATURE_COUNT; i++) {
    lines.push(`export * from './feature${i}'`)
  }
  write(join(ROOT, 'features', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 5. 循环依赖场景 =========

// --- Case A: 两个文件互相 import（最简直接环） ---
write(
  join(ROOT, 'cycles', 'a.ts'),
  `import { b, B_VALUE } from './b'

export const A_VALUE = 'A'

export const a = (): string => {
  // 首屏 import 时 B_VALUE 可能未初始化（TDZ / undefined）
  return A_VALUE + ':' + B_VALUE
}

export const callB = () => b()
`,
)
write(
  join(ROOT, 'cycles', 'b.ts'),
  `import { a, A_VALUE } from './a'

export const B_VALUE = 'B'

export const b = (): string => {
  return B_VALUE + ':' + A_VALUE
}

export const callA = () => a()
`,
)

// --- Case B: 三角环 x → y → z → x ---
write(
  join(ROOT, 'cycles', 'x.ts'),
  `import { y } from './y'
export const X = 'X'
export const x = () => 'x->' + y()
`,
)
write(
  join(ROOT, 'cycles', 'y.ts'),
  `import { z } from './z'
export const Y = 'Y'
export const y = () => 'y->' + z()
`,
)
write(
  join(ROOT, 'cycles', 'z.ts'),
  `import { x } from './x'
export const Z = 'Z'
export const z = () => 'z->' + (typeof x === 'function' ? 'x-ok' : 'x-TDZ')
`,
)

// --- Case C: 跨目录循环（services ↔ models） ---
write(
  join(ROOT, 'cycles', 'cross-service.ts'),
  `import { crossModel, type CrossModel } from './cross-model'

export const crossService = {
  build(id: number): CrossModel {
    return crossModel(id, 'from-service')
  },
}

export const describeService = () => 'cross-service'
`,
)
write(
  join(ROOT, 'cycles', 'cross-model.ts'),
  `import { describeService } from './cross-service'

export interface CrossModel {
  id: number
  source: string
  tag: string
}

export const crossModel = (id: number, source: string): CrossModel => ({
  id,
  source,
  tag: describeService(),
})
`,
)

// --- Case D: 长链循环（chain0 → chain1 → ... → chain19 → chain0） ---
const CHAIN = 20
for (let i = 0; i < CHAIN; i++) {
  const next = (i + 1) % CHAIN
  const content = `import { chain${next}Value } from './chain${next}'

export const chain${i}Value = ${i}

export const chain${i}Fn = (): number => {
  return chain${i}Value + chain${next}Value
}
`
  write(join(ROOT, 'chain', `chain${i}.ts`), content)
}
{
  const lines = []
  for (let i = 0; i < CHAIN; i++) {
    lines.push(`export * from './chain${i}'`)
  }
  write(join(ROOT, 'chain', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 6. cycles 汇总桶 =========
write(
  join(ROOT, 'cycles', 'index.ts'),
  `export * from './a'
export * from './b'
export * from './x'
export * from './y'
export * from './z'
export * from './cross-service'
export * from './cross-model'
`,
)

// ========= 7. mock 顶层桶：把所有东西聚合到一起 =========
write(
  join(ROOT, 'index.ts'),
  `// 聚合所有 mock 模块，作为首屏依赖入口
export * from './utils'
export * from './models'
export * from './services'
export * from './features'
export * from './chain'
// 循环依赖场景（与上面可能有重名导出，使用命名空间避免冲突）
export * as cycles from './cycles'

// 首屏启动时主动触发一次，确保所有模块都被评估
import { a } from './cycles/a'
import { b } from './cycles/b'
import { x } from './cycles/x'
import { chain0Fn } from './chain/chain0'
import { crossService } from './cycles/cross-service'
import { feature0 } from './features/feature0'

export const bootstrapMock = () => {
  const results = {
    a: a(),
    b: b(),
    x: x(),
    chain: chain0Fn(),
    cross: crossService.build(1),
    feature: feature0.run(10),
  }
  return results
}
`,
)

console.log('mock files generated ✓')
