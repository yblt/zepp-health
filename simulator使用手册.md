# Zepp Simulator 使用手册

## 启动
- 双击 `E:\healthy\sim\simulator\simulator.exe`
- 窗口标题：**Huami OS Simulator**

## 基本操作

| 操作 | 方法 |
|------|------|
| 上划 | 鼠标从上往下拖动 |
| 下划 | 鼠标从下往上拖动 |
| 左划 | 鼠标从左往右拖动 |
| 右划 | 鼠标从右往左拖动 |
| 点击 | 鼠标左键点击 |
| 长按 | 鼠标按住不放 |
| 物理按键 | 模拟器右侧按钮用鼠标点击 |

## 部署应用

每次修改代码后：

```bash
cd /d E:\healthy\zepp-health
zeus build
node deploy-to-simulator.js
```

部署成功后，模拟器会自动刷新。

## 安装应用到模拟器

模拟器中进入「应用列表」→ 找到「足健手环」→ 点击打开。

## 常见问题

### 模拟器白屏/卡住
关掉重开，重新运行部署脚本。

### 无法连接
检查端口 7650 是否被占用：
```bash
netstat -ano | findstr 7650
```

## 真机测试
1. 运行 `zeus login` 登录开发者账号
2. 运行 `zeus preview` 生成安装包和二维码
3. 手机 Zepp Life App → 开发者模式 → 扫码安装
