# 开关 Switch

## 引入

```js
import { UiSwitch } from "zipaper-ui"
```

## 语法

先定义变量：

```js
data(){
    return {
        val: ref(false)
    }
}
```

然后在页面中使用即可：

```html
<ui-switch z-model="val"></ui-switch>
```

完整的例子代码你可以访问： [../test/Switch](../test/Switch) 。