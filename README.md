# 沈屹 · 光遇三恋（自介网站）

纯静态网站，无框架、无构建依赖，上传即可打开。包含：首页（三扇门 + 三恋速选 + 30 秒速配 + 须知与边界）与三个风格子页（虚恋 / 病恋 / 虐恋）。

## 一、上传到 GitHub（新账号）并开启访问

### 方法 A：网页上传（最简单）
1. 登录目标 GitHub 账号，点右上角 **+ → New repository**；
2. 仓库名建议 `sky-three-loves`，选择 **Public（公开）**，不要勾选 Add a README，点 **Create repository**；
3. 在空仓库页面点 **uploading an existing file**；
4. 把本文件夹里的**全部文件和文件夹**（`index.html`、`assets`、`tools`、`README.md`、`.nojekyll`、`.gitignore`）拖进去，等上传完成点 **Commit changes**；
5. 进入仓库 **Settings → Pages**：
   - Source 选 **Deploy from a branch**；
   - Branch 选 **main**（或 master，看你仓库默认分支），目录选 **/(root)**，点 **Save**；
6. 等 1–2 分钟，访问 `https://<你的GitHub用户名>.github.io/sky-three-loves/` 即可打开。

> 注意：仓库和 Pages 都必须公开（免费账号的 Pages 不支持私有仓库）；根目录的 `.nojekyll` 是用来跳过 Jekyll 处理的，请一并上传。

### 方法 B：命令行推送
```bash
cd sky-three-loves-github
git init -b main
git add -A
git commit -m "init: 沈屹光遇三恋自介网站"
git remote add origin https://github.com/<你的GitHub用户名>/sky-three-loves.git
git push -u origin main
```
推送后按上面第 5–6 步开启 Pages。

### 绑定你自己的域名（可选）
仓库 **Settings → Pages → Custom domain** 填域名，并在域名 DNS 添加一条 CNAME 指向 `<你的GitHub用户名>.github.io`。

## 二、上传后建议改一处（分享卡片用）

`index.html`、三个子页、`tools/build-pages.mjs` 里的 `og:image` 和 `og:url` 现在写的是占位地址：

```
https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/
```

请批量替换为你的实际地址，例如 `https://xiaoming.github.io/sky-three-loves/`。
**不改也不影响网站打开**，只影响在微信/社交平台分享时抓取的标题图和链接。

## 三、目录结构

```
├─ index.html           首页（三扇门 / 速选 / 速配 / 须知 / 生成基本情况）
├─ xulian.html          虚恋子页
├─ binglian.html        病恋子页
├─ nuelian.html         虐恋子页
├─ assets/
│  ├─ css/style.css     全站样式（含四套主题）
│  ├─ js/config.js      站点配置（称呼、微信号）
│  ├─ js/main.js        交互脚本（速配、复制、吸底按钮等）
│  └─ img/              三张主题图、分享封面、favicon
├─ tools/
│  ├─ build-pages.mjs   数据驱动生成三个子页
│  └─ og-cover.html     分享封面源文件
├─ .nojekyll            GitHub Pages 必需
└─ .gitignore
```

## 四、修改内容

### 1. 改联系口径 / 微信号
编辑 `assets/js/config.js`：
```js
window.SITE_CONFIG = {
  owner: '沈屹',
  wechatId: '',          // 填上微信号后页脚自动出现“微信号 + 复制”一行；留空不显示
  groupText: '联系派派即可' // 全站联系方式的统一说法
};
```
保存刷新即可，不需要重新生成页面。

### 2. 改三个子页的大段内容
三个子页由 `tools/build-pages.mjs` 生成，**直接改生成的 HTML 也可以**（重新运行生成脚本会覆盖手工修改）。
如需批量改模板：
1. 编辑 `tools/build-pages.mjs` 里对应 `STYLES` 数据；
2. 在该目录执行 `node tools/build-pages.mjs`，会重新输出 `xulian.html` / `binglian.html` / `nuelian.html`。

### 3. 改首页
直接编辑 `index.html` 中的文字即可。

## 五、更新已上线的网站

- 网页上传方式：在仓库点 **Add file → Upload files**，重新上传改过的文件并提交；
- 命令行方式：改完执行
  ```bash
  git add -A
  git commit -m "更新说明"
  git push
  ```
- GitHub Pages 通常 1 分钟左右自动重新部署；如果微信里看到旧内容，可在链接后加 `?v=2` 强制刷新缓存。

## 六、内容说明

- 全站不显示任何年龄门槛标识，保留「理性交流」「拒绝违法与自伤引导」「演绎≠现实」等边界提示；
- 不包含下单、价格、档期、退款等交易模块，联系引导统一为 `groupText`；
- 无外部字体、无第三方脚本依赖，弱网也能较快打开。

## 七、上线检查

- [ ] 首页三扇门分别能进入虚恋 / 病恋 / 虐恋子页
- [ ] 速配测试完成后「推开这扇门」能进对应子页
- [ ] 首页「按下它 生成基本情况」可复制模板（复制失败会弹出长按复制面板）
- [ ] 手机宽度 320–430px 下无横向滚动条
- [ ] 已按需替换 `og:image` / `og:url` 占位地址
