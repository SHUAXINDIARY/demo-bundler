// 追加生成大量体积较大的 mock 模块，把 src/mock 总体积推到 ~20MB
// 运行：node scripts/gen-mock-bulk.mjs
import { mkdirSync, writeFileSync, statSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..', 'src', 'mock')

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}

// ========= 1. bulk/：400 个业务模块（每个 ~27KB） =========
const BULK_COUNT = 400
// 每个模块里放的固定骨架：类型定义 + 常量表 + 函数。靠"常量表"撑体积。
const makeBulk = (i) => {
  const prevA = (i - 1 + BULK_COUNT) % BULK_COUNT
  const prevB = (i - 2 + BULK_COUNT) % BULK_COUNT
  // 故意在 bulk 里也埋一个循环依赖：bulk0 ↔ bulk1（类型 + 运行时都参与）
  const extraImport =
    i === 0
      ? `import type { Bulk1 } from './bulk1'\nimport { bulk1 } from './bulk1'\n`
      : i === 1
      ? `import type { Bulk0 } from './bulk0'\nimport { bulk0 } from './bulk0'\n`
      : ''
  const extraMembers =
    i === 0
      ? `\nexport const bulk0PeerIndex = (): number => bulk1.index\nexport type Bulk0Peer = Bulk1\n`
      : i === 1
      ? `\nexport const bulk1PeerIndex = (): number => bulk0.index\nexport type Bulk1Peer = Bulk0\n`
      : ''

  // 200 行的"字典常量"来撑体积
  const dictLines = []
  for (let k = 0; k < 200; k++) {
    dictLines.push(
      `  ['bulk_${i}_key_${k}']: { id: ${k}, label: 'bulk-${i}-label-${k}', weight: ${
        (i * 17 + k * 31) % 1000
      }, active: ${k % 2 === 0}, tags: ['t${k % 7}', 't${k % 11}', 't${k % 13}'] },`,
    )
  }

  return `/**
 * Bulk module #${i}
 * 自动生成的大体量业务模块，用于压测 Vite 冷启动 / 构建 / HMR。
 * 维度：类型定义 + 常量字典（200 项）+ 计算函数 + 导出若干 API。
 */
import { util${i % 80} } from '../utils/util${i % 80}'
import { createModel${i % 50}, type Model${i % 50} } from '../models/model${i % 50}'
import { service${i % 60} } from '../services/service${i % 60}'
${extraImport}
export interface Bulk${i}Item {
  id: number
  label: string
  weight: number
  active: boolean
  tags: readonly string[]
}

export interface Bulk${i} {
  index: ${i}
  items: Record<string, Bulk${i}Item>
  compute(n: number): number
  describe(): string
}

// 大字典：${200} 项
export const BULK_${i}_DICT: Record<string, Bulk${i}Item> = {
${dictLines.join('\n')}
}

export const BULK_${i}_KEYS = Object.keys(BULK_${i}_DICT)

export const createBulk${i} = (): Bulk${i} => ({
  index: ${i},
  items: BULK_${i}_DICT,
  compute(n: number) {
    return util${i % 80}(n) + service${i % 60}.compute(n) + ${i}
  },
  describe() {
    return \`bulk-${i} prev=\${${prevA}} prev2=\${${prevB}} keys=\${BULK_${i}_KEYS.length}\`
  },
})

export const bulk${i} = createBulk${i}()

export const buildBulk${i}Model = (id: number): Model${i % 50} =>
  createModel${i % 50}(id, 'bulk-${i}')
${extraMembers}`
}

for (let i = 0; i < BULK_COUNT; i++) {
  write(join(ROOT, 'bulk', `bulk${i}.ts`), makeBulk(i))
}
{
  const lines = []
  for (let i = 0; i < BULK_COUNT; i++) {
    lines.push(`export * from './bulk${i}'`)
  }
  write(join(ROOT, 'bulk', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 2. data/：80 个数据快照（每个 ~90KB 的大数组字面量） =========
const DATA_COUNT = 80
const DATA_ROWS = 300 // 每个 data 文件里 300 条记录

const makeData = (i) => {
  const rows = []
  for (let r = 0; r < DATA_ROWS; r++) {
    rows.push(
      `  { id: ${r}, uuid: 'uuid-${i}-${r}-${(i * 997 + r * 131) % 1_000_003}', name: 'record-${i}-${r}', email: 'user${r}@mock-${i}.test', age: ${
        18 + (r * 13) % 60
      }, score: ${((r * 7919 + i * 31) % 10000) / 100}, city: 'city-${r % 20}', country: 'country-${r % 8}', tags: ['tag-${r % 5}', 'tag-${r % 9}', 'tag-${r % 17}'], createdAt: '2026-04-${String((r % 28) + 1).padStart(2, '0')}T${String(r % 24).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}:00Z', payload: { a: ${r}, b: ${i}, c: '${r}-${i}', nested: { x: ${r * i}, y: ${r + i}, z: '${r}*${i}' } } },`,
    )
  }
  return `/**
 * Data snapshot #${i}
 * ${DATA_ROWS} 条记录，用于测试大型常量数组对构建/tree-shaking 的影响。
 */
export interface DataRow${i} {
  id: number
  uuid: string
  name: string
  email: string
  age: number
  score: number
  city: string
  country: string
  tags: string[]
  createdAt: string
  payload: {
    a: number
    b: number
    c: string
    nested: { x: number; y: number; z: string }
  }
}

export const DATA_${i}: readonly DataRow${i}[] = [
${rows.join('\n')}
] as const

export const DATA_${i}_SIZE = DATA_${i}.length
export const getData${i} = (): readonly DataRow${i}[] => DATA_${i}
`
}

for (let i = 0; i < DATA_COUNT; i++) {
  write(join(ROOT, 'data', `data${i}.ts`), makeData(i))
}
{
  const lines = []
  for (let i = 0; i < DATA_COUNT; i++) {
    lines.push(`export * from './data${i}'`)
  }
  write(join(ROOT, 'data', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 3. heavy/：50 个"重"模块（大量类型/类/方法，~30KB/个） =========
const HEAVY_COUNT = 50
const makeHeavy = (i) => {
  // 每个 heavy 里放 60 个接口 + 60 个类 + 60 个函数
  const interfaces = []
  const classes = []
  const funcs = []
  for (let k = 0; k < 60; k++) {
    interfaces.push(
      `export interface Heavy${i}Iface${k} {\n  kind: 'heavy-${i}-${k}'\n  value: number\n  meta: { a: number; b: string; c: boolean; tags: string[] }\n  transform(input: number): number\n  describe(prefix: string): string\n}`,
    )
    classes.push(
      `export class Heavy${i}Class${k} implements Heavy${i}Iface${k} {
  readonly kind = 'heavy-${i}-${k}' as const
  value = ${k * 7 + i}
  meta = { a: ${k}, b: 'heavy-${i}-${k}', c: ${k % 2 === 0}, tags: ['h${k % 5}', 'h${k % 7}'] }
  transform(input: number): number {
    return input * ${k + 1} + this.value + ${i}
  }
  describe(prefix: string): string {
    return \`\${prefix}:heavy-${i}-${k}:\${this.value}\`
  }
}`,
    )
    funcs.push(
      `export const heavy${i}Fn${k} = (x: number, y: number = ${k}): number => {
  const a = x * ${k + 1}
  const b = y * ${i + 1}
  const c = (a + b) ^ ${(i * 31 + k * 17) & 0xff}
  return c + ${k}
}`,
    )
  }

  return `/**
 * Heavy module #${i}
 * 60 个接口 + 60 个类 + 60 个函数，模拟真实大型模块。
 */
import { util${i % 80} } from '../utils/util${i % 80}'

${interfaces.join('\n\n')}

${classes.join('\n\n')}

${funcs.join('\n\n')}

export const heavy${i}Boot = (n: number) => util${i % 80}(n) + ${i}
`
}

for (let i = 0; i < HEAVY_COUNT; i++) {
  write(join(ROOT, 'heavy', `heavy${i}.ts`), makeHeavy(i))
}
{
  const lines = []
  for (let i = 0; i < HEAVY_COUNT; i++) {
    lines.push(`export * from './heavy${i}'`)
  }
  write(join(ROOT, 'heavy', 'index.ts'), lines.join('\n') + '\n')
}

// ========= 4. 更新顶层桶文件，把 bulk / data / heavy 都接入，保证首屏依赖 =========
write(
  join(ROOT, 'index.ts'),
  `// 聚合所有 mock 模块，作为首屏依赖入口
export * from './utils'
export * from './models'
export * from './services'
export * from './features'
export * from './chain'
export * from './bulk'
export * from './data'
export * from './heavy'
// 循环依赖场景（与上面可能有重名导出，使用命名空间避免冲突）
export * as cycles from './cycles'

// 首屏启动时主动触发一次，确保所有模块都被评估
import { a } from './cycles/a'
import { b } from './cycles/b'
import { x } from './cycles/x'
import { chain0Fn } from './chain/chain0'
import { crossService } from './cycles/cross-service'
import { feature0 } from './features/feature0'
import { bulk0 } from './bulk/bulk0'
import { DATA_0_SIZE } from './data/data0'
import { heavy0Boot } from './heavy/heavy0'

export const bootstrapMock = () => {
  const results = {
    a: a(),
    b: b(),
    x: x(),
    chain: chain0Fn(),
    cross: crossService.build(1),
    feature: feature0.run(10),
    bulk: bulk0.describe(),
    data: DATA_0_SIZE,
    heavy: heavy0Boot(1),
  }
  return results
}
`,
)

// ========= 5. 汇报体积 =========
const walk = (dir) => {
  let size = 0
  let count = 0
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const s = statSync(full)
    if (s.isDirectory()) {
      const sub = walk(full)
      size += sub.size
      count += sub.count
    } else {
      size += s.size
      count += 1
    }
  }
  return { size, count }
}
const { size, count } = walk(ROOT)
console.log(`mock 体积：${(size / 1024 / 1024).toFixed(2)} MB  文件数：${count}`)
