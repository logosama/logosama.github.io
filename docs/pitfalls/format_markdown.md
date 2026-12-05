## 关于markdown的post中的换行未被正确解析问题
- Date: 12-5-2026
现象：
我写了一首简短的多行诗歌，多行文本显示到了同一行，产生了让markdown内容“原始”展示，于是使用<pre>标签包裹<slot/>，结果诗歌确实正确换行，同时markdown格式内容也正确解析，比如标题层级。但是当我打开其它笔记，发现一行内容较多时没有自动换行

原因：

解决方案：
撤销使用<pre>标签包裹<slot/>，在markdown源文件中使用空白换行来进行换行，同时发现，连续多个空换行渲染效果只是上下文本结尾换行


## 关于astro中将mardown的ArticleHeader抽象出来之后参数传递以及遇到的神秘乱码问题
现象：
1. 将文章前边的发布日期，描述，等由起初的由MarkdownPostLayout.astro负责写到ArticleHeader.astro中，然后在MarkdownPostLayout中调用ArticleHeader.astro，即<ArticleHeader></ArticleHeader>，然后出现了变量未定义的报错
2. 将<ArticleHeader>放在了<BaseLayout>前，引发了markdown正文乱码

原因：
1. 变量没有从MarkdownPostLayout传递到ArticleHearder中
2. 将<ArticleHeader>放在<BaseLayout>前导致html结构被破坏

解决方案：
1. 在调用<ArticleHeader>时传递变量，即在ArticleHeader中定义了const {frontmatter} = Astro.props，然后在调用时，将MarkdownPostLayout中的frontmatter传递过去，即<ArticleHeader frontmatter={frontmatter}></ArticleHeader>
2. 将<ArticleHeader>放到<BaseLayout>中调用
