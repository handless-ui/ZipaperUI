# 单选 RadioGroup、Radio

## 引入

```js
import { UiRadioGroup, UiRadio } from "zipaper-ui"
```

## 语法

先定义变量：

```js
data(){
    return {
        val: ref("")
    }
}
```

然后在页面中使用即可：

```html
<ui-radio-group z-model="vals">
    <ui-radio value="val1">条目一</ui-radio>
    <ui-radio value="val2">条目二</ui-radio>
    <ui-radio value="val3">条目三</ui-radio>
</ui-radio-group>
```

完整的例子代码你可以访问： [../test/Radio](../test/Radio) 。