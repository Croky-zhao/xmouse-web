# XMouse 官网（xmouse.top）

XMouse macOS 应用的官方介绍站，托管在 GitHub Pages 上。

## 文件说明

| 文件 | 作用 |
|------|------|
| `index.html` | 首页（介绍、功能、定价、下载） |
| `contact/wechat.png` | XMouse 1.1.3 起「遇到问题」弹窗读取的微信联系二维码 |
| `privacy.html` | 发布前生成的静态隐私政策 |
| `terms.html` | 发布前生成的静态用户协议 |
| `_tools/` | 本地生成和检查页面的脚本与模板 |
| `PRIVACY_POLICY.md` | 隐私政策源文件 |
| `TERMS_OF_SERVICE.md` | 用户协议源文件 |
| `CNAME` | GitHub Pages 自定义域名配置（绑 xmouse.top） |

## 部署到 GitHub Pages 步骤

1. 在 GitHub 创建新仓库 `xmouse-web`（建议 public，因为 GitHub Pages 免费版需要 public）
2. `git init && git add . && git commit -m "init"`
3. `git remote add origin https://github.com/Croky-zhao/xmouse-web.git`
4. `git push -u origin main`
5. 在 GitHub 仓库页 → Settings → Pages：
   - Source: `Deploy from a branch`
   - Branch: `main` + `/ (root)`
   - 保存
6. 等几分钟，访问 `https://croky-zhao.github.io/xmouse-web/` 看效果
7. 配置自定义域名（xmouse.top）：
   - 在域名服务商（购买 xmouse.top 的地方）添加 DNS 记录：
     - 类型: CNAME
     - 主机记录: `@` 或 `www`
     - 记录值: `croky-zhao.github.io`
   - 等 DNS 生效（5-30 分钟）
   - 回 GitHub Pages 设置页验证 xmouse.top → 启用 HTTPS

## 更新内容

- 更换微信联系二维码时，用新 PNG 覆盖 `contact/wechat.png` 并发布到原路径。保留二维码周围的白边，文件不超过 2 MiB，宽高各不超过 2048 像素。图片中应只有一个微信联系码，内容为 `u.wechat.com` 或 `weixin.qq.com` 的 HTTPS 链接。发布后核对 [线上图片](https://xmouse.top/contact/wechat.png) 并用微信扫码确认联系人。客户端每次打开弹窗时检查，失败时保留上次有效图片或随应用打包的备用码。
- 首页样式内嵌在 `index.html`。保留无需脚本即可使用的下载链接，不预取安装包。
- 发布新版时，先推送已签名的版本化 DMG。更新首页两处主链接、版本号和备用链接。备用链接指向本仓库已包含该文件的完整提交号，避免旧页面下载到其他版本。核对主、备下载内容与签名安装包逐字节一致后再切换更新清单。
- 修改 `PRIVACY_POLICY.md`、`TERMS_OF_SERVICE.md` 或 `_tools/legal.html` 后，用 Node.js 20 或更高版本在仓库根目录运行以下命令，并将生成的 HTML 一起提交。网站运行时无需 Node.js。

```sh
npm --prefix _tools ci --ignore-scripts
npm --prefix _tools run build
npm --prefix _tools test
```

## 待办

- [ ] 替换首页 Hero 区的截图占位为真实 App 截图
- [ ] 同步 PRIVACY_POLICY.md 和 TERMS_OF_SERVICE.md 与 XMouse-backend/docs/legal/ 保持一致

## 协议同步

`PRIVACY_POLICY.md` 和 `TERMS_OF_SERVICE.md` 的"源头真理"在 `XMouse-backend/docs/legal/`。
本仓库的版本是为了 GitHub Pages 部署。两边修改时记得同步。

未来可优化方案：用 GitHub Actions 自动从 XMouse-backend 拉取文档。
