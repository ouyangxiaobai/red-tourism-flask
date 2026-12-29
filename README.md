# 红色旅游景点与评价可视化

[99源码网 · 项目介绍](https://ym.maptoface.com/archives/58021) · [GitHub](https://github.com/ouyangxiaobai/red-tourism-flask) · [Gitee](https://gitee.com/asdfasdasdfe/red-tourism-flask)

Flask 负责页面路由和查询，ECharts 展示景点分布与评价信息。先阅读 [路由入口](app.py)，再对照 [数据库访问](scripts/sql.py) 和 templates 下的页面。公开版包含网站运行部分，离线采集脚本和原始评论数据未收录。

## 原项目运行截图

以下界面来自项目的运行记录，初始化空库后需另行准备本地测试数据。

### 系统登录

![系统登录](docs/1.jpg)

### 景点分布

![景点分布](docs/2.jpg)

### 地图总览

![地图总览](docs/3.jpg)

### 景点信息卡

![景点信息卡](docs/4.jpg)

## 初始化数据库

[SQL 脚本](schema.sql) 包含 13 张表的结构。请从仓库根目录启动 MySQL 客户端，使用独立的空库。

~~~sql
CREATE DATABASE hslyjd CHARACTER SET utf8mb4;
USE hslyjd;
SOURCE schema.sql;
~~~

## 部署应用

使用 Python 3.10 创建虚拟环境，激活后运行 `python -m pip install Flask PyMySQL numpy`。在启动终端配置 DB_USERNAME、DB_PASSWORD 与随机生成的 FLASK_SECRET_KEY，运行 `python app.py`，访问 http://127.0.0.1:5000/ 。原登录逻辑直接比较口令，仅使用隔离环境中的虚构账号。

请勿将本机数据库口令提交到仓库。

## 功能检查

准备测试账号、景点坐标和虚构评价。登录后访问 /scanboard，再用 /scenery 和 /evaluate 核对查询结果。

## 许可与验证范围

自有代码采用 [MIT](LICENSE) 许可，第三方声明与许可保留。安装步骤根据源码和原目录整理，未完成部署测试。旧版框架仅建议在隔离的本地环境中使用。
