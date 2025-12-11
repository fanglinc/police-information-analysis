# create_files.py
import os

# 创建文件夹
folders = ['css', 'js', 'assets', 'data']
for folder in folders:
    os.makedirs(folder, exist_ok=True)

# 创建文件列表
files = {
    'index.html': '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>《公安信息化应用基础》前测学情分析问卷</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
    <!-- 这里先放简化的HTML结构，稍后填充完整 -->
    <div class="container">
        <h1>系统部署中...</h1>
        <p>正在构建学情分析系统，请稍后查看完整版本。</p>
        <a href="dashboard.html">教师仪表板</a>
    </div>
    <script src="js/questionnaire.js"></script>
</body>
</html>''',
    
    'dashboard.html': '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>学情分析仪表板 - 教师端</title>
    <link rel="stylesheet" href="css/dashboard.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
    <!-- 仪表板框架 -->
    <div class="dashboard-container">
        <h1>学情分析仪表板</h1>
        <div id="dashboard-content">
            <p>正在加载数据...</p>
        </div>
    </div>
    <script src="js/dashboard.js"></script>
</body>
</html>''',
    
    'css/style.css': '''/* 基础样式 - 稍后填充完整 */
body {
    font-family: Arial, sans-serif;
    margin: 20px;
    padding: 0;
}''',
    
    'css/dashboard.css': '''/* 仪表板样式 */
.dashboard-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}''',
    
    'js/questionnaire.js': '''// 问卷逻辑 - 稍后填充
console.log("问卷系统初始化");''',
    
    'js/dashboard.js': '''// 仪表板逻辑
console.log("仪表板初始化");''',
    
    'README.md': '''# 公安信息化学情分析系统

## 系统简介
这是一个用于《公安信息化应用基础》课程的学情分析系统，包含：
1. 学生端问卷页面
2. 教师端数据分析仪表板
3. 六边形能力图谱可视化
4. 数据导出功能

## 部署说明
1. 将本文件夹上传到GitHub仓库
2. 启用GitHub Pages
3. 访问生成的网站链接

## 文件结构
- index.html - 学生问卷
- dashboard.html - 教师仪表板
- css/ - 样式文件
- js/ - JavaScript文件
- assets/ - 静态资源
- data/ - 数据存储

## 使用说明
1. 学生访问问卷页面填写信息
2. 数据自动保存在浏览器本地
3. 教师访问仪表板查看分析结果
4. 支持数据导出为CSV/JSON格式''',
    
    'data/README.txt': '数据文件夹，用于存储问卷数据'
}

# 写入文件
for filename, content in files.items():
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"创建文件: {filename}")

print("项目结构创建完成！")