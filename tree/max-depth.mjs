class TreeNode {
  constructor(value) {
    this.value = value
    this.left = null
    this.right = null
  }
}

const a = new TreeNode('a')
const b = new TreeNode('b')
const c = new TreeNode('c')
const d = new TreeNode('d')
const e = new TreeNode('e')
const f = new TreeNode('f')
const g = new TreeNode('g')

a.left = b
a.right = c
b.left = d
b.right = e
c.right = f
f.right = g

function getMaxDepth(root) {
  if (!root) return 0

  return Math.max(getMaxDepth(root.right), getMaxDepth(root.left)) + 1
}
