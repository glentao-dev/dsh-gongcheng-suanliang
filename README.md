# dsh-gongcheng-suanliang · 建筑工程造价能力

[English README](README.en.md)

面向 **DeepSeek Harness（DSH）** 的建筑工程造价技能插件。它把一个可被 DSH 模型调用的 `gongcheng-suanliang` 技能随包提供，专注于中国大陆建设工程的算量、清单、定额消耗量、材料价格、综合单价、费用汇总和报价复核。

> 这是方法与检查规则技能包，不内置商业定额或具体城市价格数据。遇到缺价、缺定额、口径不明或图纸依据不足时，它的规则是保留缺口、标注证据，而不是编造数字。

## 能力范围

- 工程量清单、计算式、图纸/清单对量和待确认项管理。
- 定额套用、人材机消耗量、续页/补充/勘误及地区适用性检查。
- 官方造价信息、开放数据或询价资料的结构化导入、期次/日期/含税口径和出处分层。
- 综合单价、取费、税金、费用汇总与独立复算。
- 投标报价完整性、缺价覆盖、异常价格、暂估价/暂列金额及交付风险复核。
- 附带河北·张家口、山东 2025 版计价依据的官方来源核验笔记。

完整规则见 [技能正文](skills/gongcheng-suanliang/SKILL.md)，交付检查表见 [质量门槛](skills/gongcheng-suanliang/references/quality-gates.md)。

## 安装

本包为纯 ESM、零运行时依赖的 DSH profile bundle，兼容测试版本为 `@deepseek-ai/dsh 0.3.0-rc.4`（`engines.dsh: ^0.3.0-rc.4`）。Node.js 要求 `>=20`。

### 方式一：DSH Discover 索引

DSH 官方文档说明：DSH 不内置中心商店或默认索引源。启用实验性 **Custom plugin indexes** 后，可在 **Plugins → Discover → Add index source** 添加本仓库提供的 [format 1 索引](site/index.json)：

```text
https://raw.githubusercontent.com/glentao-dev/dsh-gongcheng-suanliang/main/site/index.json
```

索引使用固定 Git commit 和包根目录，无需 npm 发布即可安装。

### 方式二：直接从 Git 安装

在已安装 DSH CLI 的环境中，参考当前版本的 `dsh plugin --help`，把以下 Git 地址安装到对应 profile：

```text
git+https://github.com/glentao-dev/dsh-gongcheng-suanliang.git
```

启用后，在支持技能加载的 DSH 会话中调用 `skill({ name: "gongcheng-suanliang" })`，或用自然语言提出工程算量/计价任务触发。

## 验证

```sh
npm test
npm pack --dry-run
```

- `npm test` 使用模拟 Cordis 注册器验证 `apply()` 注册的 provider、候选名称、frontmatter、懒加载正文、资源目录、locale 和 SVG。
- npm 包只包含运行所需的 `lib/index.js`、`cordis.patch.yml`、locale、icon、skills、README 与许可文件。
- 本地测试不等同于在每一个 DSH 版本上的真实安装与界面渲染；升级 DSH 后请重新执行安装冒烟测试。

## 权限、隐私与版权

- provider 仅用 Node 内置 `fs/promises` 读取随包技能文件；不执行 shell、不访问网络、不读写项目文件、不读取凭据、不采集遥测。
- 技能只能建议模型使用当前会话实际拥有的工具；是否执行仍由该会话权限控制。
- 本仓库不包含商业定额、扫描版标准 PDF、其他单位的私有数据或凭据。参考笔记只链接公开官方信息并记录核验日期。
- 采用 [MIT License](LICENSE)。造价成果的执业签章和专业责任由相应责任主体承担。

## 发布说明

DeepSeek Harness 没有需要官方审核后上架的集中商店。公开可发现性的官方建议路径是：公开 GitHub 仓库、添加 `dsh-plugin` 等 Topic、提供可安装 bundle 与使用说明。本仓库按该方式发布，并通过官方支持的 Discover 自定义索引格式分发；第三方索引收录不代表 DeepSeek 官方认证。

追踪仓库：[GitHub Issues](https://github.com/glentao-dev/dsh-gongcheng-suanliang/issues)。安全问题请勿公开提交敏感项目资料，见 [SECURITY.md](SECURITY.md)。
