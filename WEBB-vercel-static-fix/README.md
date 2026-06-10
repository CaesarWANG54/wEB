# 爪栈 Vercel 静态修复包

这个包用于先修复 `https://webb-plum.vercel.app/` 的空仓库 404 问题。

把本目录中的文件上传到 `CaesarWANG54/WEBB` 仓库根目录后，Vercel 会重新部署：

- `/` 显示爪栈工作台。
- `/home` 显示爪栈工作台。
- `/api/bootstrap` 返回基础 JSON。

完整后端版在桌面 `WEBB-ready-to-push`，那里已经是一个本地 Git 仓库并提交好，只差 GitHub 认证后推送。
