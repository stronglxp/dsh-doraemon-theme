# dsh-doraemon-theme

![Doraemon theme preview](screenshots/iShot_2026-12-10_21.40.34.png)

A Doraemon theme for DeepSeek Harness: recolors the app's accents to Doraemon blue in light and dark modes, and paints a Doraemon illustration behind the left sidebar and the conversation (blank home and history alike), with a translucent wash so text stays legible.

哆啦A梦主题：把 DeepSeek Harness 的强调色重着色为哆啦A梦蓝（浅色/深色均适配），并在左侧菜单栏与会话区后方铺上哆啦A梦插画，带一层半透明底色以保证文字可读。

## Install / 安装

In Desktop, open **Plugins → Add plugin** and enter `dsh-doraemon-theme`. To test a local checkout, enter its absolute directory path.

桌面端打开「插件 → 添加插件」，输入 `dsh-doraemon-theme`。本地测试时可输入插件目录的绝对路径。

For the Web profile / Web 版安装命令

```sh
dsh plugin --profile web add dsh-doraemon-theme
```

## Usage / 使用

After installing, enable it on the **Plugins** page. Turn it off there to restore the default appearance.

安装后在「插件」页启用即可；在那里关闭即可恢复默认外观。

## Release / 发布

Configure [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for `dsh-doraemon-theme` once. Select GitHub Actions, owner `stronglxp`, repository `dsh-doraemon-theme`, workflow `release.yml`, and leave the environment empty. No npm token is required.

首次发布前，在 npm 包设置的 Trusted Publisher 中选择 GitHub Actions，填写所有者 `stronglxp`、仓库 `dsh-doraemon-theme`、工作流文件 `release.yml`，环境留空。无需保存 npm 令牌。

After testing the theme, commit the new stable version and push the commit. Run these commands at that commit to publish the same archive to npm and GitHub Releases.

测试主题后，提交新版本并推送。在该提交上运行以下命令，将同一个安装包发布到 npm 和 GitHub Releases。

```sh
tag="v$(node -p "require('./package.json').version")"
git tag "$tag" && git push origin "$tag"
```

If GitHub publication fails after npm succeeds, rerun the workflow. It checks the npm archive integrity before continuing.

如果 npm 已发布而 GitHub 发布失败，可重新运行工作流。工作流会先核对 npm 包的完整性再继续。

## License / 许可证

[MIT](LICENSE)
