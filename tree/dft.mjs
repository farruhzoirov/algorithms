// Depth first traversal by using itearative approach
import a from './tree-imp.mjs'
function depthFirstTravel(root) {
  if (!root) return []

  const stack = []
  const result = []

  stack.push(root)

  while (stack.length > 0) {
    const current = stack.pop()
    result.push(current.value)
    if (current.right) stack.push(current.right)
    if (current.left) stack.push(current.left)
  }

  return result
}

console.log(depthFirstTravel(a))

function recursiveDepthFirstTravel(root) {
  const result = []
  function traverse(node) {
    if (node !== null) {
      result.push(node.value)
      traverse(node.left)
      traverse(node.right)
    }
  }

  traverse(root)
  return result
}

console.log(recursiveDepthFirstTravel(a))

// By using recursive approach
