# useCounter

计数器组合式函数。

## 用法

```ts
import { useCounter } from 'vlabkit/Composables'

const { count, inc, dec } = useCounter(0)
```

## 参数

| 参数          | 类型     | 默认值 | 说明     |
|--------------|---------|--------|---------|
| initialValue | `number` | `0`   | 初始值   |

## 返回值

| 返回值 | 类型         | 说明       |
|-------|-------------|-----------|
| count | `Ref<number>` | 当前值     |
| inc   | `() => void`  | 递增       |
| dec   | `() => void`  | 递减       |
