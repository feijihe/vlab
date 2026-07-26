# TheButton

按钮组件，支持多种变体。

## Props

| 属性      | 类型      | 默认值     | 说明       |
|----------|----------|-----------|-----------|
| variant  | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | 按钮变体 |
| disabled | `boolean` | `false`   | 是否禁用   |

## Events

| 事件名  | 参数           | 说明         |
|--------|---------------|-------------|
| click  | `MouseEvent`  | 点击事件     |

## 示例

```vue
<TheButton variant="primary">主按钮</TheButton>
<TheButton variant="secondary">次要按钮</TheButton>
<TheButton variant="danger">危险按钮</TheButton>
<TheButton disabled>禁用按钮</TheButton>
```
