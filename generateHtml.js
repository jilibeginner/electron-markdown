/**
 *
 * @param {*} 抽象语法树节点
 */
function generateHtml(node) {
  if (node.type === 'root') {
    return node.children.map(generateHtml).join('')
  } else if (node.type === 'heading') {
    return `<h${node.level}>${node.text}</h${node.level}>`
  } else if (node.type === 'paragraph') {
    return `<p>${node.text}</p>`
  } else if (node.type === 'unordered-list' || node.type === 'ordered-list') {
    const tag = node.ord ered ? 'ol' : 'ul'
    const items = node.children.map((item) => `<li>${item.text}</li>`).join('')
    return `<${tag}>${items}</${tag}>`
  }
}

exports.generateHtml = generateHtml
