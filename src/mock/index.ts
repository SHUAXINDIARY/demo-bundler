// 聚合所有 mock 模块，作为首屏依赖入口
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
