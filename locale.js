(() => {
  const localeKey = 'group-explorer.locale';
  const currentURL = new URL(location.href);
  const requestedLocale = currentURL.searchParams.get('lang');
  let locale = requestedLocale === 'zh-CN' ? 'zh-CN' : 'en';
  try {
    if (requestedLocale === 'zh-CN' || requestedLocale === 'en') {
      localStorage.setItem(localeKey, locale);
    } else if (localStorage.getItem(localeKey) === 'zh-CN') {
      locale = 'zh-CN';
    }
  } catch {
    // A URL with an explicit language also works when storage is unavailable.
  }

  document.documentElement.lang = locale;

  const switchURL = new URL(currentURL);
  switchURL.searchParams.set('lang', locale === 'zh-CN' ? 'en' : 'zh-CN');
  const languageLink = document.createElement('a');
  languageLink.href = switchURL.href;
  languageLink.lang = switchURL.searchParams.get('lang');
  languageLink.hreflang = languageLink.lang;
  languageLink.textContent = locale === 'zh-CN' ? 'English' : '简体中文';
  languageLink.className = 'ge-language-link';
  languageLink.setAttribute('translate', 'no');

  const style = document.createElement('style');
  style.textContent = `
    .ge-language-link {
      position: fixed;
      inset: auto auto max(.65rem, env(safe-area-inset-bottom)) max(.65rem, env(safe-area-inset-left));
      z-index: 15;
      padding: .3em .65em;
      border: 1px solid #506779;
      border-radius: .25em;
      background: #fff;
      color: #153d65;
      font: 500 .875rem/1.4 system-ui, sans-serif;
    }
    #myHeader .ge-language-link { position: static; display: inline-block; margin-top: .5rem; }
    .ge-language-link:focus-visible { outline: 2px solid #005fcc; outline-offset: 2px; }
  `;
  document.head.append(style);
  (document.querySelector('#myHeader .w3-center') ?? document.body).append(languageLink);

  if (locale !== 'zh-CN') return;

  const labels = new Map(Object.entries({
    'Group Explorer 3.0': '群论探索器',
    'Visualization software for the abstract algebra classroom': '抽象代数课堂的群论可视化工具',
    'Launch web app': '打开群浏览器',
    'Release 3.6.1 fixes bug in normalizer calculation': '3.6.1 版修复了正规化子计算中的错误',
    'Group Explorer Library': '群库 · 群论探索器',
    'Group Library': '群库',
    'All groups up to order 20 plus noteworthy groups of higher order': '收录所有阶数不超过 20 的群，以及有代表性的更高阶群',
    'Visualization Options': '可视化方式',
    'Cayley diagrams, multiplication tables, cycle graphs, and other visualizations available': '可查看凯莱图、乘法表、循环图和对称对象',
    'Homomorphisms': '群同态',
    'Create sheets to see relationships among groups, or have Group Explorer create them for you': '用工作表展示群之间的关系，也可以让群论探索器自动生成工作表',
    'Credits': '开发者',
    'Developed by Nathan Carter and Ray Ellis': '由 Nathan Carter 和 Ray Ellis 开发',
    'Source code repository': '源代码仓库',
    'Bug reports/feature requests': '报告问题或建议功能',
    'Citing Group Explorer 3.0': '如何引用 Group Explorer 3.0',
    'Features': '功能',
    'All those listed above, plus:': '此外还支持：',
    'Web-based application - no need to install anything': '直接在浏览器中使用，无需安装',
    'Group-theoretic computations done visually': '以可视化方式进行群论计算',
    'Integrated help system': '内置帮助文档',
    'Book': '相关教材',
    'The textbook': '教材《',
    'introduces the subject using almost exclusively visual means, and is a great companion to this software.': '》主要用图形讲解群论，适合与本工具配合使用。',
    'Article': '相关文章',
    'There is': '这篇',
    'a 2005 article': '发表于 2005 年的文章',
    'on the use of Group Explorer 1.5.8 in the classroom, but it has not been updated for the new version.': '介绍了 Group Explorer 1.5.8 在课堂中的用法。',
    'Based on a': '页面采用',
    'template. Thanks to them for sharing!': '模板，感谢作者分享。',
    'Project Home': '项目首页',
    'Find This Group': '查看此群',
    'Help': '帮助',
    'Source on GitHub': '在 GitHub 查看源代码',
    'Hide controls': '隐藏控制面板',
    'Show controls': '显示控制面板',
    'Name': '名称',
    'Order': '阶',
    'Definition': '定义',
    'GAP name': 'GAP 名称',
    'GAP ID': 'GAP 编号',
    'Other names': '其他名称',
    'More info': '更多资料',
    'Author': '作者',
    'Last modified': '最后修改时间',
    'Cayley diagram': '凯莱图',
    'Cayley diagrams': '凯莱图',
    'Cayley Diagram': '凯莱图',
    'Cayley Diagram Visualizer': '凯莱图可视化',
    'Cayley Diagram for': '凯莱图 ·',
    'Multiplication table': '乘法表',
    'multiplication table': '乘法表',
    'multiplication tables': '乘法表',
    'Multiplication Table': '乘法表',
    'Multtable Visualizer': '乘法表可视化',
    'Multiplication Table for': '乘法表 ·',
    'Object of symmetry': '对称对象',
    'Object of Symmetry': '对称对象',
    'Symmetry Object Visualizer': '对称对象可视化',
    'Object of Symmetry for': '对称对象 ·',
    'Cycle graph': '循环图',
    'cycle graph': '循环图',
    'cycle graphs': '循环图',
    'Cycle Graph': '循环图',
    'Cycle Graph Visualizer': '循环图可视化',
    'Cycle Graph for': '循环图 ·',
    'Loading groups...': '正在加载群…',
    'Group Info': '群详情',
    'Open Group Info page': '打开群详情',
    'Open Cayley Diagram visualizer': '打开凯莱图',
    'Open Multiplication Table visualizer': '打开乘法表',
    'Open Symmetry Object visualizer': '打开对称对象',
    'Open Cycle Graph visualizer': '打开循环图',
    'Expand all': '全部展开',
    'Collapse all': '全部折叠',
    'Basic facts': '基本信息',
    'Compute this in GAP': '在 GAP 中计算',
    'Views': '可视化',
    'Click any view to open a copy for exploration.': '点击任意视图，在新窗口中探索。',
    'To see all of these visualizations shown together on a sheet,': '若要在同一张工作表中查看所有视图，',
    'click here': '请点击此处',
    'Click here': '点击此处',
    '...less': '收起',
    '...more': '展开',
    'Computed properties': '群的性质',
    'Abelian group': '阿贝尔群',
    'abelian': '阿贝尔群',
    'Class equation': '类方程',
    'class equation': '类方程',
    'Cyclic group': '循环群',
    'cyclic': '循环群',
    'Subgroups': '子群',
    'subgroups': '子群',
    'Order classes': '元素阶类',
    'order class': '元素阶类',
    'order classes': '元素阶类',
    'Solvable group': '可解群',
    'solvable': '可解',
    'Generators': '生成元',
    'Generator': '生成元',
    'The element': '元素',
    'The elements': '元素',
    'generates the group.': '生成整个群。',
    'generate the group.': '共同生成整个群。',
    'Naming schemes': '元素命名方案',
    'Default element names': '默认元素名称',
    'This representation is user-defined; see below.': '这是自定义的命名方案，见下方。',
    'This representation was loaded from the group file.': '此命名方案来自群数据文件。',
    'Loaded naming schemes': '已加载的命名方案',
    'User-defined naming schemes': '自定义命名方案',
    'to make this the default representation': '将此方案设为默认',
    'to make this the default representation.': '将此方案设为默认。',
    'to add a new representation for this group.': '为此群添加命名方案。',
    'to edit this representation.': '编辑此命名方案。',
    'to remove this representation.': '删除此命名方案。',
    'Display changes': '预览更改',
    'as they would appear, without saving them.': '，暂时保留编辑状态。',
    'as they would appear, without saving them': '，暂时保留编辑状态',
    'Discard changes': '放弃更改',
    'and close editor.': '并关闭编辑器。',
    'and close editor': '并关闭编辑器',
    'Save changes': '保存更改',
    'The default naming scheme is shown above': '上方显示默认命名方案',
    'If you wish to edit or remove this representation, first make a different representation the default.': '如需编辑或删除此方案，请先将其他方案设为默认。',
    'Enter representation': '输入元素名称',
    'Notes': '笔记',
    'Click': '点击',
    'to edit notes': '编辑笔记',
    'Enter notes here...': '在此输入笔记…',
    'File data': '原始文件数据',
    'Image': '图像',
    'image': '图像',
    'Index': '指数',
    'Normal': '正规',
    'normal': '正规子群',
    'normal subgroup': '正规子群',
    'proper normal subgroup': '非平凡真正规子群',
    'First Isomorphism Theorem': '第一同构定理',
    'short exact sequence': '短正合列',
    'quotient': '商群',
    'quotient group': '商群',
    'Show me by': '显示方式：',
    'To see a visual representation of this class equation, click one of the following links:': '选择一种方式查看类方程的可视化：',
    'conjugacy classes': '共轭类',
    'lattice': '子群格',
    'isomorphic': '同构',
    'simple': '单群',
    'View': '视图',
    'Diagram': '图形',
    'Table': '表格',
    'Subsets': '子集',
    'User-defined subsets': '自定义子集',
    'Partitions': '划分',
    'In front:': '前方：',
    'Behind:': '后方：',
    'Others behind:': '其余位于后方：',
    'Elements of': '元素列表：',
    'Edit subset': '编辑子集',
    'Elements in': '子集中包含的元素',
    'Elements not in': '子集以外的元素',
    'Clear all highlighting': '清除全部高亮',
    'Compute': '计算',
    'Highlight item by': '高亮方式',
    'Highlight partition by': '为划分添加高亮',
    'an intersection': '交集',
    'a union': '并集',
    'an elementwise product': '逐元素乘积',
    'all conjugacy classes': '全部共轭类',
    'all order classes': '全部元素阶类',
    'all left cosets': '全部左陪集',
    'all right cosets': '全部右陪集',
    'Node color': '节点颜色',
    'Ring around node': '节点外圈',
    'Square around node': '节点外方框',
    'Background': '背景',
    'Border': '边框',
    'Corner': '角标',
    'Top': '顶部',
    'Generate diagram': '生成凯莱图',
    'Generate diagram this way:': '生成图形的方式：',
    'Axis': '轴',
    'Linear in': '直线排列，方向',
    'Circular in': '圆形排列，平面',
    'Rotated in': '旋转排列，平面',
    'Organize by': '按子群组织',
    'Show these arrows:': '显示以下箭头：',
    'N/A': '不适用',
    'inside': '内层',
    'outside': '外层',
    'innermost': '最内层',
    'second innermost': '次内层',
    'middle': '中间层',
    'second outermost': '次外层',
    'outermost': '最外层',
    'Arrows mean': '箭头表示',
    'right multiplication': '右乘',
    'left multiplication': '左乘',
    'Chunk this subgroup:': '按以下子群分块：',
    '(no chunking)': '（不分块）',
    'The whole group': '整个群',
    'Zoom level:': '缩放级别：',
    'Line thickness:': '线条粗细：',
    'Node radius:': '节点半径：',
    'Use this much fog:': '雾化强度：',
    'Show labels of this size:': '标签大小：',
    'Arrowhead placement:': '箭头位置：',
    'View this symmetry object:': '查看以下对称对象：',
    'Organize by subgroup:': '按子群排列：',
    'Separate cosets by:': '陪集间距：',
    'Default coloration:': '默认配色：',
    'Spectrum/rainbow': '彩虹色',
    'Grayscale': '灰度',
    'Element coloring on reorganization:': '重新排列后的元素配色：',
    "Top row colors don't change": '首行颜色固定',
    "Element colors don't change": '元素颜色固定',
    'yes': '是',
    'no': '否',
    'none': '无',
    'None': '无',
    '(None)': '（无）',
    'Sheet': '工作表',
    'Sheets': '工作表',
    'Group Explorer Sheet': '群论探索器工作表',
    'Resize': '调整大小',
    'Edit': '编辑',
    'Copy': '复制',
    'Create Connection': '添加连线',
    'Create Map': '添加映射',
    'Move Forward': '上移一层',
    'Move Backward': '下移一层',
    'Move to Front': '置于顶层',
    'Move to Back': '置于底层',
    'Delete': '删除',
    'Add element:': '添加元素：',
    'Rectangle': '矩形',
    'Text box': '文本框',
    'Add visualizer:': '添加可视化图形：',
    'Group:': '群：',
    'Cayley': '凯莱',
    'diagram': '图',
    'Multiplication': '乘法',
    'table': '表',
    'Cycle': '循环',
    'graph': '图',
    'Right-click/tap any object in the sheet for more options': '右键点击或轻触工作表中的对象，查看其他选项。',
    'Stored sheets:': '已保存的工作表：',
    'Enter new stored sheet name (may have HTML):': '输入新工作表的名称（可使用 HTML）：',
    'My new sheet': '我的新工作表',
    'OK': '确定',
    'Cancel': '取消',
    'Add': '添加',
    'Remove': '移除',
    'Enter sheet data to import (JSON):': '输入待导入的工作表数据（JSON）：',
    'Sheet export data (JSON):': '导出的工作表数据（JSON）：',
    'Load to current sheet': '载入到当前工作表',
    'Update from current sheet': '用当前工作表更新',
    'Save current sheet': '保存当前工作表',
    'Export current sheet as JSON': '将当前工作表导出为 JSON',
    'Import JSON to current sheet': '将 JSON 导入当前工作表',
    'Refresh list': '刷新列表',
    'Redraw': '重绘',
    'Clear': '清空',
    'Background color:': '背景颜色：',
    'Text:': '文本：',
    'Display as plain text (not HTML)': '按纯文本显示',
    'Text color:': '文字颜色：',
    'Text size:': '文字大小：',
    'Alignment:': '对齐方式：',
    'left': '靠左',
    'center': '居中',
    'right': '靠右',
    'Background opacity:': '背景不透明度：',
    'Line color:': '线条颜色：',
    'Draw arrowhead': '绘制箭头',
    'Morphism name:': '同态名称：',
    'Show domain and codomain': '显示定义域和陪域',
    'Show defining pairs': '显示定义映射的元素对',
    'Show injective/surjective': '显示是否为单射或满射',
    'Draw multiple arrows': '为各元素绘制箭头',
    'Arrows margin:': '箭头边距：',
    'Define homomorphism:': '定义同态：',
    'This element': '此元素',
    'Maps to this': '映射到',
    'No pairs added yet': '尚未添加元素对',
    'Full morphism mapping:': '完整的同态映射：',
    'Delete morphism': '删除同态',
    'Select target': '选择目标',
  }));

  const dynamicLabels = [
    [/^Loading groups \((\d+)%\)\.\.\.$/, '正在加载群（$1%）…'],
    [/^(\d+) subgroups$/, '$1 个子群'],
    [/^(\d+) order class(?:es)?$/, '$1 个元素阶类'],
    [/^Cayley Diagram for (.+)$/, '凯莱图 · $1'],
    [/^Multiplication Table for (.+)$/, '乘法表 · $1'],
    [/^Cycle Graph for (.+)$/, '循环图 · $1'],
    [/^Object of Symmetry for (.+)$/, '对称对象 · $1'],
    [/(^| )is a subgroup of order (\d+)\.$/, '$1是 $2 阶子群。'],
    [/^, a subgroup of order (\d+)\.?$/, '，$1 阶子群'],
    [/(^| )is (?:a|the) subset of size (\d+)\.$/, '$1是一个含 $2 个元素的子集。'],
    [/(^| )is an order class of size (\d+)\.$/, '$1是一个含 $2 个元素的阶类。'],
    [/(^| )is a conjugacy class of size (\d+)\.$/, '$1是一个含 $2 个元素的共轭类。'],
    [/(^| )is the group itself\.$/, '$1是群本身。'],
    [/(^| )is the trivial subgroup(?= \{)/, '$1是平凡子群'],
    [/^; every pair of elements commutes\.$/, '，其中任意两个元素都可交换。'],
    [/^; no element generates the whole group\.$/, '，没有任何单个元素能生成整个群。'],
    [/^is not$/, '不是'],
    [/^is$/, '是'],
    [/^is a$/, '是'],
    [/^is not a$/, '不是'],
    [/^because it is$/, '，因为它是'],
    [/^In summary,$/, '综上，'],
  ];

  function translate(value) {
    const source = value.trim().replace(/\s+/g, ' ');
    const replacement = labels.get(source);
    if (replacement !== undefined) return value.replace(value.trim(), replacement);
    for (const [pattern, localized] of dynamicLabels) {
      if (pattern.test(source)) return value.replace(value.trim(), () => source.replace(pattern, localized));
    }
    return value;
  }

  const translatedAttributes = ['title', 'aria-label', 'placeholder', 'alt'];
  const userContent = '#notes-display, #stored-sheet-list, #basic-facts .value, #file-data .value, '
    + '#graphic .NodeElement, #graphic .LinkElement, '
    + '[contenteditable], [translate="no"]';
  const skipElements = `${userContent}, script, style, template, svg, canvas`;
  const skipText = `${skipElements}, textarea, input, `
    + '#GroupTable tbody td:not(.noDiagram) div, #user-naming-schemes td';
  const root = new URL('.', currentURL);
  const localPages = new Set(['', 'index.html', 'GroupExplorer.html', 'GroupInfo.html', 'CayleyDiagram.html',
    'Multtable.html', 'CycleGraph.html', 'SymmetryObject.html', 'Sheet.html', 'help-zh.html']);

  function localizeElement(element) {
    if (element.closest(skipElements)) return;
    for (const name of translatedAttributes) {
      const value = element.getAttribute(name);
      if (value !== null) {
        const localized = translate(value);
        if (localized !== value) element.setAttribute(name, localized);
      }
    }
    if (element.matches('a[href]')) {
      const href = element.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      if (element.querySelector('i.fa-question-circle') && (
        href.startsWith('help/') || href === 'javascript:VC.help()'
      )) {
        element.href = new URL('help-zh.html?lang=zh-CN', root).href;
        return;
      }
      if (!URL.canParse(href, currentURL)) return;
      const url = new URL(element.href, currentURL);
      if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
      if (localPages.has(url.pathname.slice(root.pathname.length)) && !url.searchParams.has('lang')) {
        // Keep group URLs and other parameter values byte-for-byte as provided by the app.
        const hash = url.hash;
        url.hash = '';
        element.href = `${url.href}${url.search ? '&' : '?'}lang=zh-CN${hash}`;
      }
    }
  }

  function localizeText(node) {
    if (!node.parentElement || node.parentElement.closest(skipText)) return;
    const value = node.nodeValue;
    const localized = value === 'Order' && node.parentElement.matches('#generation-strategy th')
      ? '嵌套顺序'
      : translate(value);
    if (localized !== value) node.nodeValue = localized;
  }

  function localizeSubtree(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      localizeText(node);
    } else if (node.nodeType === Node.ELEMENT_NODE && !node.closest(skipElements)) {
      localizeElement(node);
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        if (walker.currentNode.nodeType === Node.TEXT_NODE) localizeText(walker.currentNode);
        else localizeElement(walker.currentNode);
      }
    }
  }

  document.title = translate(document.title);
  localizeSubtree(document.body);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'childList') record.addedNodes.forEach(localizeSubtree);
      else if (record.type === 'characterData') localizeText(record.target);
      else localizeElement(record.target);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...translatedAttributes, 'href'],
  });
})();
