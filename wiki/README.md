# Wiki 源文件

这些是 `dsh-purge-yg` 的 Wiki 页面源文件。

## 发布到 GitHub Wiki

GitHub 的 wiki 仓库要**先在网页建第一页**才会生成：

1. 打开 https://github.com/cswfwm/dsh-purge-yg/wiki
2. 点 **Create the first page**
3. 标题填 `Home`，内容粘贴 `Home.md`
4. 保存

之后 wiki 仓库就存在了，剩余页面可以一次性推上去：

```bash
git clone https://github.com/cswfwm/dsh-purge-yg.wiki.git
cp *.md dsh-purge-yg.wiki/ && cd dsh-purge-yg.wiki
git add -A && git commit -m "wiki" && git push
```

## 页面

| 文件 | 页面 |
|---|---|
| `Home.md` | 首页 |
| `功能.md` | 功能 |
| `防撤回.md` | 防撤回 |
| `人设卡.md` | 人设卡 |
| `备份与回滚.md` | 备份与回滚 |
| `常见问题.md` | 常见问题 |
| `_Sidebar.md` | 侧边栏 |
