const markdownText = `
# 标题
这是一个段落。

- 列表 1
- 列表 2

这是第二个段落

1. 西瓜
2.哈密瓜
`

function tokenize(markdownText) {
  const lines = markdownText.split('\n')
  const tokens = []

  for (const line of lines) {
    if (line.startsWith('#')) {
      const level = line.match(/^#+/)[0].length
      const text = line.slice(level).trim()
      tokens.push({
        type: 'heading',
        level,
        text,
      })
    } else if (line.startsWith('-')) {
      const text = line.slice(2).trim()
      tokens.push({
        type: 'list-item',
        ordered: false,
        text,
      })
    } else if (line.match(/^\d+\./)) {
      const text = line.slice(2).trim()
      tokens.push({
        type: 'list-item',
        ordered: true,
        text,
      })
    } else if (line.trim() !== '') {
      tokens.push({
        type: 'paragraph',
        text: line.trim(),
      })
    }
  }
  return tokens
}

module.exports = {
  tokenize,
}
