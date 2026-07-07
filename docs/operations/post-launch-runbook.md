# 上线后运维 Runbook

适用范围：Phoenician Alphabet / 腓尼基字母 静态站生产环境。  
技术栈：Astro + Cloudflare Pages + GitHub Actions。  
目标：把生产发布、域名、索引、观测、巡检和排障整理成一份可执行文档。

## 1. 生产基线

- 英文主站：`/`
- 中文站点：`/zh-cn/`
- 生产发布：GitHub `main` 分支触发 GitHub Actions，部署到 Cloudflare Pages
- 规范主域名：以 `PUBLIC_SITE_ORIGIN` 为唯一生产真值源

当前实现依赖以下机制：
- `PUBLIC_SITE_ORIGIN` 用于 canonical、OG URL、结构化数据、`sitemap.xml`、`robots.txt`
- `PUBLIC_GOOGLE_SITE_VERIFICATION` 用于 Google Search Console meta 验证
- `PUBLIC_CF_WEB_ANALYTICS_TOKEN` 用于 Cloudflare Web Analytics
- `PUBLIC_GA_MEASUREMENT_ID` 用于可选 GA4

## 2. GitHub Secrets

生产发布至少需要以下 GitHub Secrets：

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_PAGES_PROJECT_NAME`
- `PUBLIC_SITE_ORIGIN`
- `PUBLIC_GOOGLE_SITE_VERIFICATION`
- `PUBLIC_CF_WEB_ANALYTICS_TOKEN`
- `PUBLIC_GA_MEASUREMENT_ID`

建议约束：
- `PUBLIC_SITE_ORIGIN` 必须是正式主域名，包含协议，不带尾斜杠
- GitHub Secrets 作为唯一生产配置来源，避免和 Cloudflare Pages 面板变量并行维护
- 修改域名、GSC 验证 token、GA4 ID 后，必须重新触发一次 `main` 生产构建

## 3. Cloudflare Pages 生产发布与域名

发布链路：

```text
git push origin main
  -> GitHub Actions
  -> npm ci
  -> npm test -- tests/build-output.test.ts
  -> npm run build
  -> wrangler pages deploy dist --branch=main
```

发布要求：
- Cloudflare Pages 的 production branch 固定为 `main`
- 自定义域名只保留一个规范主域名
- Preview 域名只用于 PR 预览，不作为 SEO 或索引判断对象
- 生产域名切换后，优先核查 `PUBLIC_SITE_ORIGIN` 是否同步更新

上线后首轮验收 URL：
- `/`
- `/zh-cn/`
- 任一英文内容页
- 任一中文内容页
- `/sitemap.xml`
- `/robots.txt`

## 4. Google Search Console

目标：确认站点可被验证、抓取、索引、统计搜索表现。

建议流程：
1. 优先创建 Domain Property；如果不方便，再退回 URL-prefix property
2. 使用 meta 验证时，配置 `PUBLIC_GOOGLE_SITE_VERIFICATION`
3. 部署生产后提交 `https://<正式域名>/sitemap.xml`
4. 使用 URL Inspection 抽查以下页面：
   - `/`
   - `/what-is-phoenician-alphabet/`
   - `/zh-cn/`
   - `/zh-cn/alphabet/`

首周重点观察：
- `Pages` 中是否出现已索引 URL
- 是否出现大量 `Discovered - currently not indexed`
- canonical 是否被 Google 识别为正式主域名
- 英文根路径与 `/zh-cn/` 路径是否都开始进入索引

## 5. Cloudflare Web Analytics

目标：提供首发阶段最小流量观测基线。

关注指标：
- Visits
- Pageviews
- Top pages
- Top referrers
- Countries
- Devices

路径分析建议：
- 英文流量：根路径及非 `/zh-cn/` 页面
- 中文流量：`/zh-cn/` 页面

判断原则：
- Cloudflare 有访问但 GSC 暂无数据，不算故障
- Cloudflare 主要用于看访问与来源，不用于判断索引是否健康

## 6. GA4 可选接入

GA4 不是首发硬依赖，只在需要更细的参与度分析时启用。

建议只看最小集合：
- Sessions
- Engaged sessions
- Average engagement time
- Landing pages

启用时机：
- 已有稳定访问，需要区分“被访问”与“被认真阅读”
- 需要更细的落地页参与度分析

不建议首发即做复杂事件埋点。对这个静态站，先保持最小化配置。

## 7. 如何判断开始有自然流量

不要只看“有没有访问”，要看“是否开始出现稳定搜索曝光”。

可视为进入正轨的信号：
- GSC 连续多天出现非 0 impressions
- GSC 出现稳定 top pages，而不是零散单日曝光
- Cloudflare referrer 开始出现 `google` 或 `bing`
- `/zh-cn/` 页面开始单独出现 impressions 或 landing page 访问

不宜过早下结论的情况：
- 上线 1 到 3 天内 GSC 没有明显数据
- Cloudflare 有少量直接访问，但还没有搜索 referrer

## 8. 巡检节奏

### T+7 天

- 确认 Cloudflare Pages production deployment 稳定
- 抽查 canonical、`hreflang`、`sitemap.xml`、`robots.txt`
- 确认 GSC 验证和 sitemap 提交成功
- 确认 Cloudflare Web Analytics 已累计访问数据
- 记录首批已索引页面

### T+30 天

- 查看 GSC 的 top queries、top pages、CTR、平均排名
- 比较英文根路径与 `/zh-cn/` 流量差异
- 找出有 impressions 但 CTR 偏低的页面
- 检查长期未索引页面是否集中在某类内容
- 查看 Cloudflare referrer 是否已出现持续搜索来源

### T+90 天

- 评估哪些页面类型最先起量
- 判断中文内容是否值得继续扩展
- 比较 sitemap 覆盖与实际索引覆盖
- 评估是否需要启用或深化 GA4 参与度分析

## 9. 上线当天检查清单

### 发布前

- [ ] GitHub Secrets 已配置完整
- [ ] `PUBLIC_SITE_ORIGIN` 已设置为正式主域名
- [ ] Cloudflare Pages production branch 为 `main`
- [ ] 自定义域名已绑定且 TLS 正常

### 发布后 10 分钟内

- [ ] `/` 可访问
- [ ] `/zh-cn/` 可访问
- [ ] `/sitemap.xml` 可访问且 URL 全为正式主域名
- [ ] `/robots.txt` 可访问且 `Sitemap:` 指向正式主域名
- [ ] 页面源码存在 canonical
- [ ] 页面源码存在正确的 `hreflang`
- [ ] 页面源码存在 Search Console 验证 meta
- [ ] 页面源码存在 Cloudflare Analytics 脚本
- [ ] 页面源码存在 GA4 脚本（如果启用）

### 发布后 24 小时内

- [ ] GSC 属性验证通过
- [ ] `sitemap.xml` 提交成功
- [ ] URL Inspection 可抓取主页和中英文代表页
- [ ] Cloudflare Web Analytics 已出现访问数据

## 10. 常见故障排查路径

### canonical、OG、sitemap、robots 指向错误域名

优先排查：
1. `PUBLIC_SITE_ORIGIN` 是否正确
2. 最新生产部署是否真的来自 `main`
3. 页面源码和 `/sitemap.xml` 是否仍输出旧域名

### GSC 验证失败

优先排查：
1. 页面源码是否存在 `google-site-verification` meta
2. 属性类型是否匹配当前验证方式
3. 最新生产部署是否包含新的 verification token

### `sitemap.xml` 或 `robots.txt` 异常

优先排查：
1. 线上 URL 是否可访问
2. 返回内容中是否仍有 `example.com`
3. `PUBLIC_SITE_ORIGIN` 是否遗漏或错误

### Cloudflare Web Analytics 无数据

优先排查：
1. 页面源码是否注入 beacon 脚本
2. `PUBLIC_CF_WEB_ANALYTICS_TOKEN` 是否正确
3. 是否只是数据延迟

### GA4 无数据

优先排查：
1. 页面源码是否加载 `gtag.js`
2. `PUBLIC_GA_MEASUREMENT_ID` 是否正确
3. GA4 Realtime 是否能看到自己的访问

### 长期无自然流量

优先排查顺序：
1. 是否为索引问题，而不是内容问题
2. GSC 是否已有 impressions
3. 是否存在大量 `Discovered` 或 `Crawled` 但未索引页面
4. 如果已有 impressions 但 clicks 很少，再考虑标题与摘要点击率问题

## 11. 每周 15 分钟例行检查

建议每周固定一次，按以下顺序执行：

1. 看 GSC：impressions、clicks、top queries、top pages
2. 看 Cloudflare：top pages、top referrers、国家与设备
3. 比较英文根路径与 `/zh-cn/` 表现
4. 记录异常：
   - 索引下降
   - referrer 异常归零
   - 某类页面持续无曝光
5. 决定本周是否需要内容优化，而不是先改技术实现

## 12. 运行原则

- 先确认生产配置与索引链路，再讨论内容质量
- 先解决域名与 canonical 问题，再判断 SEO 表现
- 观测工具分工明确：
  - GSC 负责“搜索可见性”
  - Cloudflare 负责“站点访问基线”
  - GA4 负责“参与度补充”
