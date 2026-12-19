# dsh-gongcheng-suanliang · Construction cost estimation for DSH

[简体中文](README.md)

A packaged skill bundle for **DeepSeek Harness (DSH)** that exposes the `gongcheng-suanliang` skill for construction cost workflows in mainland China: quantity takeoff, bills of quantities, regional quota consumption, material-price provenance, fee build-up, tender checks and settlement review.

> This is a methodology and quality-gate skill. It does not bundle commercial quota tables, proprietary price databases or project documents. When evidence is missing, the expected result is a visible open item, not an invented number.

## Install

The package is a zero-dependency ESM DSH profile bundle. It is tested for `@deepseek-ai/dsh 0.3.0-rc.4` (`engines.dsh: ^0.3.0-rc.4`) and requires Node.js 20 or newer.

DSH does not ship a central app store or a default third-party index. Enable **Custom plugin indexes**, open **Plugins → Discover → Add index source**, and use the format-1 index:

```text
https://raw.githubusercontent.com/glentao-dev/dsh-gongcheng-suanliang/main/site/index.json
```

Alternatively install the Git repository with a current DSH CLI profile command, using the URL:

```text
git+https://github.com/glentao-dev/dsh-gongcheng-suanliang.git
```

After activation, load `skill({ name: "gongcheng-suanliang" })` in a session whose preset accepts skills, or ask a construction quantity/cost question that matches the skill description.

## Verify

```sh
npm test
npm pack --dry-run
```

The smoke test exercises the provider against a mock Cordis `skills` registry, checks the bundled frontmatter, lazy body read, resource base, locales and icon. It is not a substitute for testing on every DSH release.

## Safety and scope

- The provider only reads bundled files with Node's built-in `fs/promises`. It makes no network requests, runs no shell commands, modifies no project files, reads no credentials and collects no telemetry.
- The skill never replaces professional sign-off, statutory review or contractual allocation of responsibility.
- No commercial quota data, private project files or credentials are included. See [SECURITY.md](SECURITY.md) and [LICENSE](LICENSE) (MIT).

DSH currently provides no official reviewed central marketplace. This repository uses the documented public GitHub and custom-index distribution path; inclusion in a third-party index is not DeepSeek certification.
