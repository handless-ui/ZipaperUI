# 多选 CheckGroup、Check

## 引入

```js
import { UiCheckGroup, UiCheck } from "zipaper-ui"
```

## 语法

先定义变量：

```js
data(){
    return {
        vals: ref([])
    }
}
```

然后在页面中使用即可：

```html
<ui-check-group z-model="vals">
    <ui-check value="val1">条目一</ui-check>
    <ui-check value="val2">条目二</ui-check>
    <ui-check value="val3">条目三</ui-check>
</ui-check-group>
```

完整的例子代码你可以访问： [../test/Check](../test/Check) 。