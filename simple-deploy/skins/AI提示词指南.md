# 🤖 AI仓鼠皮肤制作提示词指南

## 🎯 基础提示词模板

### 通用格式
```
[主题描述] cute cartoon hamster, [具体特征], [装备/装饰], 200x200px, PNG format, transparent background, simple design, clean lines, vibrant colors
```

## 📋 具体提示词

### 基础皮肤
```
male-hamster.png:
"cute cartoon male hamster, simple design, brown fur, friendly expression, 200x200px, PNG format, transparent background, clean lines"

female-hamster.png:
"cute cartoon female hamster, simple design, light brown fur, friendly expression, 200x200px, PNG format, transparent background, clean lines"

baby-hamster.png:
"cute cartoon baby hamster, small size, chubby cheeks, innocent expression, 200x200px, PNG format, transparent background, clean lines"
```

### 运动主题
```
basketball-hamster.png:
"cute cartoon hamster wearing basketball uniform, orange jersey, basketball in hands, sports cap, 200x200px, PNG format, transparent background, simple design"

soccer-hamster.png:
"cute cartoon hamster wearing soccer uniform, blue jersey, soccer ball, cleats, 200x200px, PNG format, transparent background, simple design"

tennis-hamster.png:
"cute cartoon hamster wearing tennis outfit, white polo shirt, tennis racket, tennis cap, 200x200px, PNG format, transparent background, simple design"

swimming-hamster.png:
"cute cartoon hamster wearing swimming gear, blue swimsuit, swimming goggles, swim cap, 200x200px, PNG format, transparent background, simple design"

running-hamster.png:
"cute cartoon hamster wearing running outfit, red running shirt, running shoes, headband, 200x200px, PNG format, transparent background, simple design"

yoga-hamster.png:
"cute cartoon hamster wearing yoga outfit, purple yoga pants, yoga mat, peaceful expression, 200x200px, PNG format, transparent background, simple design"
```

### 节日主题
```
christmas-hamster.png:
"cute cartoon hamster wearing Christmas hat, red and white hat, Christmas gift, festive colors, 200x200px, PNG format, transparent background, simple design"

birthday-hamster.png:
"cute cartoon hamster wearing birthday hat, colorful hat, birthday cake, party decorations, 200x200px, PNG format, transparent background, simple design"

halloween-hamster.png:
"cute cartoon hamster wearing Halloween costume, pumpkin hat, spooky but cute, orange and black colors, 200x200px, PNG format, transparent background, simple design"

valentine-hamster.png:
"cute cartoon hamster with Valentine theme, pink heart, rose, romantic colors, 200x200px, PNG format, transparent background, simple design"

newyear-hamster.png:
"cute cartoon hamster wearing New Year hat, gold hat, fireworks, celebration theme, 200x200px, PNG format, transparent background, simple design"

easter-hamster.png:
"cute cartoon hamster with Easter theme, Easter eggs, pastel colors, spring flowers, 200x200px, PNG format, transparent background, simple design"
```

### 季节主题
```
spring-hamster.png:
"cute cartoon hamster with spring theme, cherry blossoms, green leaves, pink flowers, 200x200px, PNG format, transparent background, simple design"

summer-hamster.png:
"cute cartoon hamster with summer theme, sunglasses, beach hat, sun, blue sky, 200x200px, PNG format, transparent background, simple design"

autumn-hamster.png:
"cute cartoon hamster with autumn theme, orange leaves, scarf, warm colors, 200x200px, PNG format, transparent background, simple design"

winter-hamster.png:
"cute cartoon hamster with winter theme, snow, winter hat, scarf, white and blue colors, 200x200px, PNG format, transparent background, simple design"

rainy-hamster.png:
"cute cartoon hamster with rainy theme, umbrella, rain boots, raindrops, 200x200px, PNG format, transparent background, simple design"

sunny-hamster.png:
"cute cartoon hamster with sunny theme, sun hat, bright yellow sun, warm colors, 200x200px, PNG format, transparent background, simple design"
```

### 特殊主题
```
golden-hamster.png:
"cute cartoon hamster with golden theme, golden fur, crown, sparkles, luxury design, 200x200px, PNG format, transparent background, simple design"

space-hamster.png:
"cute cartoon hamster wearing astronaut suit, space helmet, space background, futuristic design, 200x200px, PNG format, transparent background, simple design"

ninja-hamster.png:
"cute cartoon hamster wearing ninja outfit, black ninja suit, ninja mask, ninja sword, 200x200px, PNG format, transparent background, simple design"
```

## 🛠️ AI工具使用建议

### Midjourney
- 使用 `/imagine` 命令
- 添加 `--ar 1:1` 参数确保正方形比例
- 使用 `--v 6` 或最新版本
- 添加 `--style cute` 确保可爱风格

### DALL-E
- 使用 DALL-E 3 获得更好效果
- 在提示词中明确指定风格
- 可以多次生成选择最佳结果

### Stable Diffusion
- 使用 "cute cartoon" 作为正面提示词
- 添加负面提示词避免复杂背景
- 调整CFG Scale到7-8之间

## 📝 生成后处理步骤

### 1. 尺寸调整
- 确保图片为200x200像素
- 保持宽高比1:1
- 使用高质量缩放算法

### 2. 格式转换
- 转换为PNG格式
- 确保透明背景
- 优化文件大小（<100KB）

### 3. 质量检查
- 检查细节是否清晰
- 确认颜色是否合适
- 测试在小尺寸下的显示效果

### 4. 文件命名
- 按规范命名文件
- 放入对应主题文件夹
- 更新制作清单

## 🔄 制作流程

1. **选择AI工具**：Midjourney/DALL-E/Stable Diffusion
2. **输入提示词**：使用上述模板
3. **生成图片**：多次生成选择最佳
4. **后期处理**：调整尺寸和格式
5. **质量检查**：确保符合要求
6. **保存文件**：按规范命名和保存

## 💡 优化技巧

### 提示词优化
- 添加 "simple design" 避免过于复杂
- 使用 "clean lines" 确保清晰度
- 指定具体颜色避免随机色彩
- 添加 "cute" 确保可爱风格

### 生成策略
- 每个皮肤生成3-5个版本
- 选择最符合要求的版本
- 可以混合多个版本的优点
- 保持整体风格一致性
