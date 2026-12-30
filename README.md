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

为了在离开公司后，仍能通过 Codex 官方远程连接访问工位上的 Mac，并继续处理 SSH 远程项目，我设计了两层守护机制。

**日常保持网络在线，锁屏后进一步维护远程工作环境。** 代理或应用异常时按需恢复，解锁后停止干预应用和线路。

<p align="center">
  <a href="https://jimwang92.github.io/PingCat/#pc-remote-ready"><picture>
    <source media="(max-width: 640px)" srcset="docs/images/recovery-small.webp">
    <img src="docs/images/recovery.webp" width="736" alt="PingCat 开启自动守护后，定时并行检查公司认证和外网。外站异常换站复查，认证失效再次确认后才登录，遇到人工验证暂停并提示。锁屏且已开启应用维护时，按设置启动未运行的 Clash。外网可用后检查线路。正常保留原节点，连续两轮确认故障时优先切同地区节点，再尝试保底代理。已在自动组时由 Clash 选点。线路可用才自动启动未运行的 Codex，已运行则等待自行重连。线路未就绪就暂缓启动。解锁后停止应用维护，继续监测公司网络。">
  </picture></a>
</p>

两次锁屏实测中，从发现公司认证失效到确认网络恢复，先后检查用了 **37.2 秒**，同时检查用了 **15.9 秒**。正式版 1.4.0 通过了 **270 项离线测试**。

PingCat 负责准备网络和应用环境，远程会话是否连通仍需单独验证。
