<p align="right"><a href="#设计与验证">设计与验证 ↓</a>　·　<a href="https://jimwang92.github.io/PingCat/">查看产品故事 ↗</a></p>

<p>
<a href="https://jimwang92.github.io/PingCat/"><picture>
  <source media="(max-width: 640px)" srcset="images/01-office-small.webp">
  <img src="images/01-office.webp" width="100%" alt="PingCat · 你下班，猫接班。公司办公网络自用的 macOS 菜单栏工具。">
</picture></a>
<a href="https://jimwang92.github.io/PingCat/#main"><picture>
  <source media="(max-width: 640px)" srcset="images/02-reconnect-small.webp">
  <img src="images/02-reconnect.webp" width="100%" alt="人到家了，登录框还在公司。开启自动守护后，PingCat 会核实登录页，隔 10 秒再确认后才尝试登录。">
</picture></a>
<a href="https://jimwang92.github.io/PingCat/"><picture>
  <source media="(max-width: 640px)" srcset="images/03-signals-small.webp">
  <img src="images/03-signals.webp" width="100%" alt="菜单栏的八种表情表示守护状态，圆点表示外网连接情况。">
</picture></a>
<a href="https://jimwang92.github.io/PingCat/#report"><picture>
  <source media="(max-width: 640px)" srcset="images/04-reports-small.webp">
  <img src="images/04-reports.webp" width="100%" alt="运行报告记录断线和重连时间，自动守护自检帮助区分认证和外网异常。截图使用示例数据。">
</picture></a>
<a href="https://jimwang92.github.io/PingCat/"><picture>
  <source media="(max-width: 640px)" srcset="images/05-offline-small.webp">
  <img src="images/05-offline.webp" width="100%" alt="你点离线，猫也下班。主动离线会关掉自动守护，即使重启也不会自动登录。">
</picture></a>
</p>

PingCat 1.4.0 · macOS 14 及以上 · Apple 芯片　[个人主页](https://github.com/JimWang92)

## 设计与验证

我把三个开关减到两个。自动守护负责恢复上网认证，应用维护只在锁屏后介入。这样，白天我主动关掉的应用就不会被重新打开。

<p align="center"><img width="700" src="docs/images/recovery.svg" alt="自动守护同时检查公司认证和外网。仅外站异常就换站复查，认证失效则再次确认后重连，遇到人工验证就暂停并提示。"></p>

从发现掉线到确认恢复，先后检查用了 **37.2 秒**，同时检查用了 **15.9 秒**（锁屏实测，各一次）。

我负责设计与验收，Codex 协助开发。1.4.0 通过了 270 项离线测试。
