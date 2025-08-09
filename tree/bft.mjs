// breadth-first traversal
import a from './tree-imp.mjs'

function breadthFirstTraversal(root) {
  if (!root) return []

  const result = []
  const queue = []

  queue.push(root)

  while (queue.length > 0) {
    const current = queue.shift()
    result.push(current.value)

    if (current.left) queue.push(current.left)
    if (current.right) queue.push(current.right)
  }

  return result
}

console.log(breadthFirstTraversal(a))
