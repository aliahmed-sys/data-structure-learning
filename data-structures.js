// Data structures definitions and code examples
const dataStructures = {
    array: {
        title: "Arrays",
        description: "A collection of elements stored at contiguous memory locations.",
        explanation: {
            overview: "An array is a data structure consisting of a collection of elements, each identified by at least one array index or key. Arrays are one of the simplest and most widely used data structures.",
            keyConcepts: [
                "Elements are stored in contiguous memory locations",
                "Access time is O(1) using index",
                "Fixed size in some languages, dynamic in others",
                "Zero-based indexing is common"
            ],
            complexity: {
                "Access": "O(1)",
                "Search": "O(n)",
                "Insertion": "O(n)",
                "Deletion": "O(n)"
            }
        },
        code: {
            python: `# Python Array Example
arr = [1, 2, 3, 4, 5]

# Access element
print(arr[0])  # Output: 1

# Insert element
arr.append(6)  # O(1) amortized
arr.insert(2, 10)  # O(n)

# Delete element
arr.remove(3)  # O(n)
del arr[0]  # O(n)

# Search
if 4 in arr:  # O(n)
    print("Found")

# Iterate
for item in arr:
    print(item)`,
            cpp: `// C++ Array Example
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {1, 2, 3, 4, 5};
    
    // Access element
    cout << arr[0] << endl;  // Output: 1
    
    // Insert element
    arr.push_back(6);  // O(1) amortized
    arr.insert(arr.begin() + 2, 10);  // O(n)
    
    // Delete element
    arr.erase(arr.begin());  // O(n)
    
    // Search
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == 4) {
            cout << "Found" << endl;
            break;
        }
    }
    
    return 0;
}`,
            c: `// C Array Example
#include <stdio.h>

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int size = 5;
    
    // Access element
    printf("%d\\n", arr[0]);  // Output: 1
    
    // Insert element (manual)
    int newArr[6];
    for (int i = 0; i < size; i++) {
        newArr[i] = arr[i];
    }
    newArr[size] = 6;
    size++;
    
    // Delete element (manual)
    for (int i = 1; i < size; i++) {
        arr[i-1] = arr[i];
    }
    size--;
    
    // Search
    for (int i = 0; i < size; i++) {
        if (arr[i] == 4) {
            printf("Found\\n");
            break;
        }
    }
    
    return 0;
}`,
            java: `// Java Array Example
import java.util.ArrayList;
import java.util.Arrays;

public class ArrayExample {
    public static void main(String[] args) {
        ArrayList<Integer> arr = new ArrayList<>(
            Arrays.asList(1, 2, 3, 4, 5)
        );
        
        // Access element
        System.out.println(arr.get(0));  // Output: 1
        
        // Insert element
        arr.add(6);  // O(1) amortized
        arr.add(2, 10);  // O(n)
        
        // Delete element
        arr.remove(0);  // O(n)
        
        // Search
        if (arr.contains(4)) {  // O(n)
            System.out.println("Found");
        }
        
        // Iterate
        for (int item : arr) {
            System.out.println(item);
        }
    }
}`
        }
    },
    linkedlist: {
        title: "Linked Lists",
        description: "A linear data structure where elements are linked using pointers.",
        explanation: {
            overview: "A linked list is a linear data structure in which elements are stored in nodes, and each node points to the next node in the sequence. Unlike arrays, linked lists are not stored in contiguous memory locations.",
            keyConcepts: [
                "Each node contains data and a pointer to the next node",
                "Dynamic size - can grow or shrink during execution",
                "No random access - must traverse from head",
                "Memory efficient - only uses what's needed"
            ],
            complexity: {
                "Access": "O(n)",
                "Search": "O(n)",
                "Insertion": "O(1) at head, O(n) elsewhere",
                "Deletion": "O(1) at head, O(n) elsewhere"
            }
        },
        code: {
            python: `# Python Linked List Example
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
    
    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        last = self.head
        while last.next:
            last = last.next
        last.next = new_node
    
    def prepend(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
    
    def delete(self, data):
        if not self.head:
            return
        if self.head.data == data:
            self.head = self.head.next
            return
        current = self.head
        while current.next:
            if current.next.data == data:
                current.next = current.next.next
                return
            current = current.next
    
    def display(self):
        current = self.head
        while current:
            print(current.data, end=" -> ")
            current = current.next
        print("None")

# Usage
ll = LinkedList()
ll.append(1)
ll.append(2)
ll.prepend(0)
ll.display()  # 0 -> 1 -> 2 -> None`,
            cpp: `// C++ Linked List Example
#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class LinkedList {
private:
    Node* head;
public:
    LinkedList() : head(nullptr) {}
    
    void append(int data) {
        Node* new_node = new Node(data);
        if (!head) {
            head = new_node;
            return;
        }
        Node* last = head;
        while (last->next) {
            last = last->next;
        }
        last->next = new_node;
    }
    
    void prepend(int data) {
        Node* new_node = new Node(data);
        new_node->next = head;
        head = new_node;
    }
    
    void display() {
        Node* current = head;
        while (current) {
            cout << current->data << " -> ";
            current = current->next;
        }
        cout << "NULL" << endl;
    }
};

int main() {
    LinkedList ll;
    ll.append(1);
    ll.append(2);
    ll.prepend(0);
    ll.display();
    return 0;
}`,
            c: `// C Linked List Example
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* createNode(int data) {
    Node* new_node = (Node*)malloc(sizeof(Node));
    new_node->data = data;
    new_node->next = NULL;
    return new_node;
}

void append(Node** head, int data) {
    Node* new_node = createNode(data);
    if (*head == NULL) {
        *head = new_node;
        return;
    }
    Node* last = *head;
    while (last->next != NULL) {
        last = last->next;
    }
    last->next = new_node;
}

void display(Node* head) {
    Node* current = head;
    while (current != NULL) {
        printf("%d -> ", current->data);
        current = current->next;
    }
    printf("NULL\\n");
}

int main() {
    Node* head = NULL;
    append(&head, 1);
    append(&head, 2);
    display(head);
    return 0;
}`,
            java: `// Java Linked List Example
class Node {
    int data;
    Node next;
    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    Node head;
    
    void append(int data) {
        Node new_node = new Node(data);
        if (head == null) {
            head = new_node;
            return;
        }
        Node last = head;
        while (last.next != null) {
            last = last.next;
        }
        last.next = new_node;
    }
    
    void prepend(int data) {
        Node new_node = new Node(data);
        new_node.next = head;
        head = new_node;
    }
    
    void display() {
        Node current = head;
        while (current != null) {
            System.out.print(current.data + " -> ");
            current = current.next;
        }
        System.out.println("NULL");
    }
}

public class LinkedListExample {
    public static void main(String[] args) {
        LinkedList ll = new LinkedList();
        ll.append(1);
        ll.append(2);
        ll.prepend(0);
        ll.display();
    }
}`
        }
    },
    stack: {
        title: "Stacks",
        description: "A LIFO (Last In First Out) data structure.",
        explanation: {
            overview: "A stack is a linear data structure that follows the LIFO (Last In First Out) principle. Elements are added and removed from the same end, called the top of the stack.",
            keyConcepts: [
                "LIFO principle - last element added is first removed",
                "Two main operations: push (add) and pop (remove)",
                "Can be implemented using arrays or linked lists",
                "Used in function calls, expression evaluation, undo operations"
            ],
            complexity: {
                "Push": "O(1)",
                "Pop": "O(1)",
                "Peek": "O(1)",
                "Search": "O(n)"
            }
        },
        code: {
            python: `# Python Stack Example
class Stack:
    def __init__(self):
        self.items = []
    
    def push(self, item):
        self.items.append(item)  # O(1)
    
    def pop(self):
        if self.is_empty():
            return None
        return self.items.pop()  # O(1)
    
    def peek(self):
        if self.is_empty():
            return None
        return self.items[-1]  # O(1)
    
    def is_empty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)

# Usage
stack = Stack()
stack.push(1)
stack.push(2)
stack.push(3)
print(stack.pop())  # Output: 3
print(stack.peek())  # Output: 2`,
            cpp: `// C++ Stack Example
#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> s;
    
    // Push elements
    s.push(1);
    s.push(2);
    s.push(3);
    
    // Pop element
    cout << s.top() << endl;  // Output: 3
    s.pop();
    
    // Peek
    cout << s.top() << endl;  // Output: 2
    
    return 0;
}`,
            c: `// C Stack Example
#include <stdio.h>
#include <stdlib.h>
#define MAX 100

typedef struct {
    int items[MAX];
    int top;
} Stack;

Stack* createStack() {
    Stack* s = (Stack*)malloc(sizeof(Stack));
    s->top = -1;
    return s;
}

void push(Stack* s, int item) {
    if (s->top >= MAX - 1) {
        printf("Stack overflow\\n");
        return;
    }
    s->items[++s->top] = item;
}

int pop(Stack* s) {
    if (s->top < 0) {
        printf("Stack underflow\\n");
        return -1;
    }
    return s->items[s->top--];
}

int peek(Stack* s) {
    if (s->top < 0) return -1;
    return s->items[s->top];
}

int main() {
    Stack* s = createStack();
    push(s, 1);
    push(s, 2);
    push(s, 3);
    printf("%d\\n", pop(s));  // Output: 3
    printf("%d\\n", peek(s));  // Output: 2
    return 0;
}`,
            java: `// Java Stack Example
import java.util.Stack;

public class StackExample {
    public static void main(String[] args) {
        Stack<Integer> stack = new Stack<>();
        
        // Push elements
        stack.push(1);
        stack.push(2);
        stack.push(3);
        
        // Pop element
        System.out.println(stack.pop());  // Output: 3
        
        // Peek
        System.out.println(stack.peek());  // Output: 2
        
        // Check if empty
        System.out.println(stack.isEmpty());  // Output: false
    }
}`
        }
    },
    queue: {
        title: "Queues",
        description: "A FIFO (First In First Out) data structure.",
        explanation: {
            overview: "A queue is a linear data structure that follows the FIFO (First In First Out) principle. Elements are added at the rear and removed from the front.",
            keyConcepts: [
                "FIFO principle - first element added is first removed",
                "Two main operations: enqueue (add) and dequeue (remove)",
                "Can be implemented using arrays or linked lists",
                "Used in scheduling, BFS, printer queues"
            ],
            complexity: {
                "Enqueue": "O(1)",
                "Dequeue": "O(1)",
                "Front": "O(1)",
                "Search": "O(n)"
            }
        },
        code: {
            python: `# Python Queue Example
from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()
    
    def enqueue(self, item):
        self.items.append(item)  # O(1)
    
    def dequeue(self):
        if self.is_empty():
            return None
        return self.items.popleft()  # O(1)
    
    def front(self):
        if self.is_empty():
            return None
        return self.items[0]  # O(1)
    
    def is_empty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)

# Usage
queue = Queue()
queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
print(queue.dequeue())  # Output: 1
print(queue.front())  # Output: 2`,
            cpp: `// C++ Queue Example
#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;
    
    // Enqueue elements
    q.push(1);
    q.push(2);
    q.push(3);
    
    // Dequeue element
    cout << q.front() << endl;  // Output: 1
    q.pop();
    
    // Front element
    cout << q.front() << endl;  // Output: 2
    
    return 0;
}`,
            c: `// C Queue Example
#include <stdio.h>
#include <stdlib.h>
#define MAX 100

typedef struct {
    int items[MAX];
    int front, rear;
} Queue;

Queue* createQueue() {
    Queue* q = (Queue*)malloc(sizeof(Queue));
    q->front = -1;
    q->rear = -1;
    return q;
}

void enqueue(Queue* q, int item) {
    if (q->rear >= MAX - 1) {
        printf("Queue overflow\\n");
        return;
    }
    if (q->front == -1) q->front = 0;
    q->items[++q->rear] = item;
}

int dequeue(Queue* q) {
    if (q->front == -1 || q->front > q->rear) {
        printf("Queue underflow\\n");
        return -1;
    }
    return q->items[q->front++];
}

int front(Queue* q) {
    if (q->front == -1) return -1;
    return q->items[q->front];
}

int main() {
    Queue* q = createQueue();
    enqueue(q, 1);
    enqueue(q, 2);
    enqueue(q, 3);
    printf("%d\\n", dequeue(q));  // Output: 1
    printf("%d\\n", front(q));  // Output: 2
    return 0;
}`,
            java: `// Java Queue Example
import java.util.LinkedList;
import java.util.Queue;

public class QueueExample {
    public static void main(String[] args) {
        Queue<Integer> queue = new LinkedList<>();
        
        // Enqueue elements
        queue.offer(1);
        queue.offer(2);
        queue.offer(3);
        
        // Dequeue element
        System.out.println(queue.poll());  // Output: 1
        
        // Front element
        System.out.println(queue.peek());  // Output: 2
        
        // Check if empty
        System.out.println(queue.isEmpty());  // Output: false
    }
}`
        }
    },
    tree: {
        title: "Trees",
        description: "A hierarchical data structure with nodes connected by edges.",
        explanation: {
            overview: "A tree is a non-linear data structure consisting of nodes connected by edges. Each tree has a root node and may have child nodes. Trees are used to represent hierarchical relationships.",
            keyConcepts: [
                "Root node - topmost node",
                "Parent and child relationships",
                "Leaf nodes - nodes with no children",
                "Height and depth of nodes",
                "Used in file systems, DOM, decision trees"
            ],
            complexity: {
                "Search": "O(n)",
                "Insertion": "O(n)",
                "Deletion": "O(n)",
                "Traversal": "O(n)"
            }
        },
        code: {
            python: `# Python Tree Example
class TreeNode:
    def __init__(self, data):
        self.data = data
        self.children = []
    
    def add_child(self, child):
        self.children.append(child)
    
    def print_tree(self, level=0):
        print("  " * level + str(self.data))
        for child in self.children:
            child.print_tree(level + 1)

# Usage
root = TreeNode("Root")
child1 = TreeNode("Child 1")
child2 = TreeNode("Child 2")
root.add_child(child1)
root.add_child(child2)
root.print_tree()`,
            cpp: `// C++ Tree Example
#include <iostream>
#include <vector>
using namespace std;

class TreeNode {
public:
    int data;
    vector<TreeNode*> children;
    TreeNode(int val) : data(val) {}
    
    void addChild(TreeNode* child) {
        children.push_back(child);
    }
    
    void printTree(int level = 0) {
        for (int i = 0; i < level; i++) cout << "  ";
        cout << data << endl;
        for (auto child : children) {
            child->printTree(level + 1);
        }
    }
};

int main() {
    TreeNode* root = new TreeNode(1);
    TreeNode* child1 = new TreeNode(2);
    TreeNode* child2 = new TreeNode(3);
    root->addChild(child1);
    root->addChild(child2);
    root->printTree();
    return 0;
}`,
            c: `// C Tree Example
#include <stdio.h>
#include <stdlib.h>

typedef struct TreeNode {
    int data;
    struct TreeNode** children;
    int childCount;
} TreeNode;

TreeNode* createNode(int data) {
    TreeNode* node = (TreeNode*)malloc(sizeof(TreeNode));
    node->data = data;
    node->children = NULL;
    node->childCount = 0;
    return node;
}

void addChild(TreeNode* parent, TreeNode* child) {
    parent->childCount++;
    parent->children = realloc(parent->children, 
        parent->childCount * sizeof(TreeNode*));
    parent->children[parent->childCount - 1] = child;
}

void printTree(TreeNode* node, int level) {
    for (int i = 0; i < level; i++) printf("  ");
    printf("%d\\n", node->data);
    for (int i = 0; i < node->childCount; i++) {
        printTree(node->children[i], level + 1);
    }
}

int main() {
    TreeNode* root = createNode(1);
    TreeNode* child1 = createNode(2);
    TreeNode* child2 = createNode(3);
    addChild(root, child1);
    addChild(root, child2);
    printTree(root, 0);
    return 0;
}`,
            java: `// Java Tree Example
import java.util.ArrayList;
import java.util.List;

class TreeNode {
    int data;
    List<TreeNode> children;
    
    TreeNode(int data) {
        this.data = data;
        this.children = new ArrayList<>();
    }
    
    void addChild(TreeNode child) {
        children.add(child);
    }
    
    void printTree(int level) {
        for (int i = 0; i < level; i++) System.out.print("  ");
        System.out.println(data);
        for (TreeNode child : children) {
            child.printTree(level + 1);
        }
    }
}

public class TreeExample {
    public static void main(String[] args) {
        TreeNode root = new TreeNode(1);
        TreeNode child1 = new TreeNode(2);
        TreeNode child2 = new TreeNode(3);
        root.addChild(child1);
        root.addChild(child2);
        root.printTree(0);
    }
}`
        }
    },
    bst: {
        title: "Binary Search Trees",
        description: "A binary tree where left child < parent < right child.",
        explanation: {
            overview: "A Binary Search Tree (BST) is a binary tree data structure where each node has at most two children, and for each node, all values in the left subtree are less than the node's value, and all values in the right subtree are greater.",
            keyConcepts: [
                "Left child < Parent < Right child",
                "Efficient search, insertion, and deletion",
                "In-order traversal gives sorted order",
                "Height-balanced trees (AVL, Red-Black) maintain O(log n) operations"
            ],
            complexity: {
                "Search": "O(log n) average, O(n) worst",
                "Insertion": "O(log n) average, O(n) worst",
                "Deletion": "O(log n) average, O(n) worst",
                "Traversal": "O(n)"
            }
        },
        code: {
            python: `# Python BST Example
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None
    
    def insert(self, val):
        self.root = self._insert(self.root, val)
    
    def _insert(self, root, val):
        if not root:
            return TreeNode(val)
        if val < root.val:
            root.left = self._insert(root.left, val)
        else:
            root.right = self._insert(root.right, val)
        return root
    
    def search(self, val):
        return self._search(self.root, val)
    
    def _search(self, root, val):
        if not root or root.val == val:
            return root
        if val < root.val:
            return self._search(root.left, val)
        return self._search(root.right, val)
    
    def inorder(self):
        result = []
        self._inorder(self.root, result)
        return result
    
    def _inorder(self, root, result):
        if root:
            self._inorder(root.left, result)
            result.append(root.val)
            self._inorder(root.right, result)

# Usage
bst = BST()
bst.insert(5)
bst.insert(3)
bst.insert(7)
print(bst.inorder())  # [3, 5, 7]`,
            cpp: `// C++ BST Example
#include <iostream>
using namespace std;

class TreeNode {
public:
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

class BST {
private:
    TreeNode* root;
    
    TreeNode* insert(TreeNode* node, int val) {
        if (!node) return new TreeNode(val);
        if (val < node->val)
            node->left = insert(node->left, val);
        else
            node->right = insert(node->right, val);
        return node;
    }
    
    void inorder(TreeNode* node) {
        if (node) {
            inorder(node->left);
            cout << node->val << " ";
            inorder(node->right);
        }
    }
    
public:
    BST() : root(nullptr) {}
    
    void insert(int val) {
        root = insert(root, val);
    }
    
    void printInorder() {
        inorder(root);
        cout << endl;
    }
};

int main() {
    BST bst;
    bst.insert(5);
    bst.insert(3);
    bst.insert(7);
    bst.printInorder();  // 3 5 7
    return 0;
}`,
            c: `// C BST Example
#include <stdio.h>
#include <stdlib.h>

typedef struct TreeNode {
    int val;
    struct TreeNode* left;
    struct TreeNode* right;
} TreeNode;

TreeNode* createNode(int val) {
    TreeNode* node = (TreeNode*)malloc(sizeof(TreeNode));
    node->val = val;
    node->left = node->right = NULL;
    return node;
}

TreeNode* insert(TreeNode* root, int val) {
    if (!root) return createNode(val);
    if (val < root->val)
        root->left = insert(root->left, val);
    else
        root->right = insert(root->right, val);
    return root;
}

void inorder(TreeNode* root) {
    if (root) {
        inorder(root->left);
        printf("%d ", root->val);
        inorder(root->right);
    }
}

int main() {
    TreeNode* root = NULL;
    root = insert(root, 5);
    root = insert(root, 3);
    root = insert(root, 7);
    inorder(root);  // 3 5 7
    printf("\\n");
    return 0;
}`,
            java: `// Java BST Example
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) {
        this.val = val;
        this.left = this.right = null;
    }
}

class BST {
    TreeNode root;
    
    void insert(int val) {
        root = insert(root, val);
    }
    
    TreeNode insert(TreeNode root, int val) {
        if (root == null) return new TreeNode(val);
        if (val < root.val)
            root.left = insert(root.left, val);
        else
            root.right = insert(root.right, val);
        return root;
    }
    
    void inorder() {
        inorder(root);
        System.out.println();
    }
    
    void inorder(TreeNode root) {
        if (root != null) {
            inorder(root.left);
            System.out.print(root.val + " ");
            inorder(root.right);
        }
    }
}

public class BSTExample {
    public static void main(String[] args) {
        BST bst = new BST();
        bst.insert(5);
        bst.insert(3);
        bst.insert(7);
        bst.inorder();  // 3 5 7
    }
}`
        }
    },
    heap: {
        title: "Heaps",
        description: "A complete binary tree that satisfies the heap property.",
        explanation: {
            overview: "A heap is a specialized tree-based data structure that satisfies the heap property. In a max heap, parent nodes are greater than or equal to their children. In a min heap, parent nodes are less than or equal to their children.",
            keyConcepts: [
                "Complete binary tree structure",
                "Max heap: parent >= children",
                "Min heap: parent <= children",
                "Used in priority queues, heap sort",
                "Efficiently implemented as arrays"
            ],
            complexity: {
                "Insert": "O(log n)",
                "Extract Max/Min": "O(log n)",
                "Peek": "O(1)",
                "Build Heap": "O(n)"
            }
        },
        code: {
            python: `# Python Heap Example
import heapq

# Min heap (default)
heap = []
heapq.heappush(heap, 3)
heapq.heappush(heap, 1)
heapq.heappush(heap, 4)
heapq.heappush(heap, 2)

print(heapq.heappop(heap))  # Output: 1 (min)
print(heapq.heappop(heap))  # Output: 2

# Max heap (negate values)
max_heap = []
heapq.heappush(max_heap, -3)
heapq.heappush(max_heap, -1)
heapq.heappush(max_heap, -4)
print(-heapq.heappop(max_heap))  # Output: 4 (max)`,
            cpp: `// C++ Heap Example
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    // Min heap
    priority_queue<int, vector<int>, greater<int>> minHeap;
    minHeap.push(3);
    minHeap.push(1);
    minHeap.push(4);
    minHeap.push(2);
    
    cout << minHeap.top() << endl;  // Output: 1
    minHeap.pop();
    
    // Max heap (default)
    priority_queue<int> maxHeap;
    maxHeap.push(3);
    maxHeap.push(1);
    maxHeap.push(4);
    
    cout << maxHeap.top() << endl;  // Output: 4
    maxHeap.pop();
    
    return 0;
}`,
            c: `// C Heap Example
#include <stdio.h>
#include <stdlib.h>
#define MAX 100

typedef struct {
    int arr[MAX];
    int size;
} MinHeap;

MinHeap* createHeap() {
    MinHeap* heap = (MinHeap*)malloc(sizeof(MinHeap));
    heap->size = 0;
    return heap;
}

void swap(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

void heapifyUp(MinHeap* heap, int idx) {
    int parent = (idx - 1) / 2;
    if (idx > 0 && heap->arr[parent] > heap->arr[idx]) {
        swap(&heap->arr[parent], &heap->arr[idx]);
        heapifyUp(heap, parent);
    }
}

void insert(MinHeap* heap, int val) {
    if (heap->size >= MAX) return;
    heap->arr[heap->size] = val;
    heapifyUp(heap, heap->size);
    heap->size++;
}

int main() {
    MinHeap* heap = createHeap();
    insert(heap, 3);
    insert(heap, 1);
    insert(heap, 4);
    printf("%d\\n", heap->arr[0]);  // Output: 1
    return 0;
}`,
            java: `// Java Heap Example
import java.util.PriorityQueue;

public class HeapExample {
    public static void main(String[] args) {
        // Min heap (default)
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        minHeap.offer(3);
        minHeap.offer(1);
        minHeap.offer(4);
        minHeap.offer(2);
        
        System.out.println(minHeap.poll());  // Output: 1
        System.out.println(minHeap.poll());  // Output: 2
        
        // Max heap
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>((a, b) -> b - a);
        maxHeap.offer(3);
        maxHeap.offer(1);
        maxHeap.offer(4);
        
        System.out.println(maxHeap.poll());  // Output: 4
    }
}`
        }
    },
    hashtable: {
        title: "Hash Tables",
        description: "A data structure that maps keys to values using a hash function.",
        explanation: {
            overview: "A hash table (hash map) is a data structure that implements an associative array, mapping keys to values. It uses a hash function to compute an index into an array of buckets, from which the desired value can be found.",
            keyConcepts: [
                "Hash function maps keys to array indices",
                "Handles collisions using chaining or open addressing",
                "Average case O(1) for search, insert, delete",
                "Used in dictionaries, caches, symbol tables"
            ],
            complexity: {
                "Search": "O(1) average, O(n) worst",
                "Insert": "O(1) average, O(n) worst",
                "Delete": "O(1) average, O(n) worst",
                "Space": "O(n)"
            }
        },
        code: {
            python: `# Python Hash Table Example
class HashTable:
    def __init__(self, size=10):
        self.size = size
        self.table = [[] for _ in range(size)]
    
    def _hash(self, key):
        return hash(key) % self.size
    
    def insert(self, key, value):
        index = self._hash(key)
        for pair in self.table[index]:
            if pair[0] == key:
                pair[1] = value
                return
        self.table[index].append([key, value])
    
    def get(self, key):
        index = self._hash(key)
        for pair in self.table[index]:
            if pair[0] == key:
                return pair[1]
        return None
    
    def delete(self, key):
        index = self._hash(key)
        for i, pair in enumerate(self.table[index]):
            if pair[0] == key:
                del self.table[index][i]
                return

# Usage
ht = HashTable()
ht.insert("apple", 5)
ht.insert("banana", 3)
print(ht.get("apple"))  # Output: 5`,
            cpp: `// C++ Hash Table Example
#include <iostream>
#include <list>
#include <vector>
using namespace std;

class HashTable {
private:
    vector<list<pair<string, int>>> table;
    int size;
    
    int hash(string key) {
        int hash_val = 0;
        for (char c : key) {
            hash_val += c;
        }
        return hash_val % size;
    }
    
public:
    HashTable(int s = 10) : size(s) {
        table.resize(size);
    }
    
    void insert(string key, int value) {
        int index = hash(key);
        for (auto& pair : table[index]) {
            if (pair.first == key) {
                pair.second = value;
                return;
            }
        }
        table[index].push_back({key, value});
    }
    
    int get(string key) {
        int index = hash(key);
        for (auto& pair : table[index]) {
            if (pair.first == key) {
                return pair.second;
            }
        }
        return -1;
    }
};

int main() {
    HashTable ht;
    ht.insert("apple", 5);
    ht.insert("banana", 3);
    cout << ht.get("apple") << endl;  // Output: 5
    return 0;
}`,
            c: `// C Hash Table Example
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define SIZE 10

typedef struct Node {
    char key[50];
    int value;
    struct Node* next;
} Node;

typedef struct {
    Node* buckets[SIZE];
} HashTable;

int hash(char* key) {
    int sum = 0;
    for (int i = 0; key[i]; i++) {
        sum += key[i];
    }
    return sum % SIZE;
}

HashTable* createHashTable() {
    HashTable* ht = (HashTable*)malloc(sizeof(HashTable));
    for (int i = 0; i < SIZE; i++) {
        ht->buckets[i] = NULL;
    }
    return ht;
}

void insert(HashTable* ht, char* key, int value) {
    int index = hash(key);
    Node* new_node = (Node*)malloc(sizeof(Node));
    strcpy(new_node->key, key);
    new_node->value = value;
    new_node->next = ht->buckets[index];
    ht->buckets[index] = new_node;
}

int get(HashTable* ht, char* key) {
    int index = hash(key);
    Node* current = ht->buckets[index];
    while (current) {
        if (strcmp(current->key, key) == 0) {
            return current->value;
        }
        current = current->next;
    }
    return -1;
}

int main() {
    HashTable* ht = createHashTable();
    insert(ht, "apple", 5);
    insert(ht, "banana", 3);
    printf("%d\\n", get(ht, "apple"));  // Output: 5
    return 0;
}`,
            java: `// Java Hash Table Example
import java.util.HashMap;

public class HashTableExample {
    public static void main(String[] args) {
        HashMap<String, Integer> map = new HashMap<>();
        
        // Insert
        map.put("apple", 5);
        map.put("banana", 3);
        map.put("cherry", 8);
        
        // Get
        System.out.println(map.get("apple"));  // Output: 5
        
        // Check if contains
        System.out.println(map.containsKey("banana"));  // Output: true
        
        // Remove
        map.remove("cherry");
        
        // Iterate
        for (String key : map.keySet()) {
            System.out.println(key + ": " + map.get(key));
        }
    }
}`
        }
    },
    graph: {
        title: "Graphs",
        description: "A collection of nodes (vertices) connected by edges.",
        explanation: {
            overview: "A graph is a non-linear data structure consisting of nodes (vertices) and edges that connect them. Graphs can be directed or undirected, weighted or unweighted.",
            keyConcepts: [
                "Vertices (nodes) and edges",
                "Directed vs undirected graphs",
                "Weighted vs unweighted edges",
                "Representation: adjacency list or adjacency matrix",
                "Used in social networks, maps, web pages"
            ],
            complexity: {
                "Add Vertex": "O(1)",
                "Add Edge": "O(1)",
                "Remove Vertex": "O(V + E)",
                "Remove Edge": "O(1)",
                "BFS/DFS": "O(V + E)"
            }
        },
        code: {
            python: `# Python Graph Example
from collections import defaultdict

class Graph:
    def __init__(self):
        self.graph = defaultdict(list)
    
    def add_edge(self, u, v):
        self.graph[u].append(v)
        self.graph[v].append(u)  # Undirected graph
    
    def dfs(self, start, visited=None):
        if visited is None:
            visited = set()
        visited.add(start)
        print(start, end=" ")
        for neighbor in self.graph[start]:
            if neighbor not in visited:
                self.dfs(neighbor, visited)
    
    def bfs(self, start):
        visited = set()
        queue = [start]
        visited.add(start)
        
        while queue:
            node = queue.pop(0)
            print(node, end=" ")
            for neighbor in self.graph[node]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)

# Usage
g = Graph()
g.add_edge(0, 1)
g.add_edge(0, 2)
g.add_edge(1, 3)
g.bfs(0)  # 0 1 2 3`,
            cpp: `// C++ Graph Example
#include <iostream>
#include <vector>
#include <queue>
#include <unordered_set>
using namespace std;

class Graph {
private:
    vector<vector<int>> adj;
    int vertices;
    
public:
    Graph(int v) : vertices(v) {
        adj.resize(v);
    }
    
    void addEdge(int u, int v) {
        adj[u].push_back(v);
        adj[v].push_back(u);  // Undirected
    }
    
    void bfs(int start) {
        vector<bool> visited(vertices, false);
        queue<int> q;
        q.push(start);
        visited[start] = true;
        
        while (!q.empty()) {
            int node = q.front();
            q.pop();
            cout << node << " ";
            
            for (int neighbor : adj[node]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    q.push(neighbor);
                }
            }
        }
    }
};

int main() {
    Graph g(4);
    g.addEdge(0, 1);
    g.addEdge(0, 2);
    g.addEdge(1, 3);
    g.bfs(0);  // 0 1 2 3
    return 0;
}`,
            c: `// C Graph Example
#include <stdio.h>
#include <stdlib.h>
#define MAX 100

typedef struct {
    int adj[MAX][MAX];
    int vertices;
} Graph;

Graph* createGraph(int v) {
    Graph* g = (Graph*)malloc(sizeof(Graph));
    g->vertices = v;
    for (int i = 0; i < v; i++) {
        for (int j = 0; j < v; j++) {
            g->adj[i][j] = 0;
        }
    }
    return g;
}

void addEdge(Graph* g, int u, int v) {
    g->adj[u][v] = 1;
    g->adj[v][u] = 1;  // Undirected
}

void bfs(Graph* g, int start) {
    int visited[MAX] = {0};
    int queue[MAX], front = 0, rear = 0;
    
    queue[rear++] = start;
    visited[start] = 1;
    
    while (front < rear) {
        int node = queue[front++];
        printf("%d ", node);
        
        for (int i = 0; i < g->vertices; i++) {
            if (g->adj[node][i] && !visited[i]) {
                visited[i] = 1;
                queue[rear++] = i;
            }
        }
    }
}

int main() {
    Graph* g = createGraph(4);
    addEdge(g, 0, 1);
    addEdge(g, 0, 2);
    addEdge(g, 1, 3);
    bfs(g, 0);  // 0 1 2 3
    printf("\\n");
    return 0;
}`,
            java: `// Java Graph Example
import java.util.*;

class Graph {
    private int vertices;
    private List<List<Integer>> adj;
    
    Graph(int v) {
        vertices = v;
        adj = new ArrayList<>();
        for (int i = 0; i < v; i++) {
            adj.add(new ArrayList<>());
        }
    }
    
    void addEdge(int u, int v) {
        adj.get(u).add(v);
        adj.get(v).add(u);  // Undirected
    }
    
    void bfs(int start) {
        boolean[] visited = new boolean[vertices];
        Queue<Integer> queue = new LinkedList<>();
        queue.offer(start);
        visited[start] = true;
        
        while (!queue.isEmpty()) {
            int node = queue.poll();
            System.out.print(node + " ");
            
            for (int neighbor : adj.get(node)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
    }
}

public class GraphExample {
    public static void main(String[] args) {
        Graph g = new Graph(4);
        g.addEdge(0, 1);
        g.addEdge(0, 2);
        g.addEdge(1, 3);
        g.bfs(0);  // 0 1 2 3
    }
}`
        }
    },
    trie: {
        title: "Tries",
        description: "A tree-like data structure for efficient string storage and retrieval.",
        explanation: {
            overview: "A trie (prefix tree) is a tree-like data structure used to store strings. Each node represents a character, and paths from root to leaf represent words. Tries are efficient for prefix matching and autocomplete features.",
            keyConcepts: [
                "Each node represents a character",
                "Paths from root represent words",
                "Efficient prefix searching",
                "Used in autocomplete, spell checkers, IP routing"
            ],
            complexity: {
                "Insert": "O(m) where m is word length",
                "Search": "O(m) where m is word length",
                "Delete": "O(m) where m is word length",
                "Prefix Search": "O(m + k) where k is number of matches"
            }
        },
        code: {
            python: `# Python Trie Example
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    
    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True
    
    def search(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end
    
    def starts_with(self, prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True

# Usage
trie = Trie()
trie.insert("apple")
trie.insert("app")
print(trie.search("app"))  # True
print(trie.starts_with("app"))  # True`,
            cpp: `// C++ Trie Example
#include <iostream>
#include <unordered_map>
using namespace std;

class TrieNode {
public:
    unordered_map<char, TrieNode*> children;
    bool isEnd;
    TrieNode() : isEnd(false) {}
};

class Trie {
private:
    TrieNode* root;
    
public:
    Trie() {
        root = new TrieNode();
    }
    
    void insert(string word) {
        TrieNode* node = root;
        for (char c : word) {
            if (node->children.find(c) == node->children.end()) {
                node->children[c] = new TrieNode();
            }
            node = node->children[c];
        }
        node->isEnd = true;
    }
    
    bool search(string word) {
        TrieNode* node = root;
        for (char c : word) {
            if (node->children.find(c) == node->children.end()) {
                return false;
            }
            node = node->children[c];
        }
        return node->isEnd;
    }
    
    bool startsWith(string prefix) {
        TrieNode* node = root;
        for (char c : prefix) {
            if (node->children.find(c) == node->children.end()) {
                return false;
            }
            node = node->children[c];
        }
        return true;
    }
};

int main() {
    Trie trie;
    trie.insert("apple");
    trie.insert("app");
    cout << trie.search("app") << endl;  // 1 (true)
    cout << trie.startsWith("app") << endl;  // 1 (true)
    return 0;
}`,
            c: `// C Trie Example
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>
#define ALPHABET_SIZE 26

typedef struct TrieNode {
    struct TrieNode* children[ALPHABET_SIZE];
    bool isEnd;
} TrieNode;

TrieNode* createNode() {
    TrieNode* node = (TrieNode*)malloc(sizeof(TrieNode));
    node->isEnd = false;
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        node->children[i] = NULL;
    }
    return node;
}

void insert(TrieNode* root, char* word) {
    TrieNode* node = root;
    for (int i = 0; word[i]; i++) {
        int index = word[i] - 'a';
        if (!node->children[index]) {
            node->children[index] = createNode();
        }
        node = node->children[index];
    }
    node->isEnd = true;
}

bool search(TrieNode* root, char* word) {
    TrieNode* node = root;
    for (int i = 0; word[i]; i++) {
        int index = word[i] - 'a';
        if (!node->children[index]) {
            return false;
        }
        node = node->children[index];
    }
    return node->isEnd;
}

int main() {
    TrieNode* root = createNode();
    insert(root, "apple");
    insert(root, "app");
    printf("%d\\n", search(root, "app"));  // 1 (true)
    return 0;
}`,
            java: `// Java Trie Example
class TrieNode {
    TrieNode[] children;
    boolean isEnd;
    
    TrieNode() {
        children = new TrieNode[26];
        isEnd = false;
    }
}

class Trie {
    private TrieNode root;
    
    Trie() {
        root = new TrieNode();
    }
    
    void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int index = c - 'a';
            if (node.children[index] == null) {
                node.children[index] = new TrieNode();
            }
            node = node.children[index];
        }
        node.isEnd = true;
    }
    
    boolean search(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int index = c - 'a';
            if (node.children[index] == null) {
                return false;
            }
            node = node.children[index];
        }
        return node.isEnd;
    }
    
    boolean startsWith(String prefix) {
        TrieNode node = root;
        for (char c : prefix.toCharArray()) {
            int index = c - 'a';
            if (node.children[index] == null) {
                return false;
            }
            node = node.children[index];
        }
        return true;
    }
}

public class TrieExample {
    public static void main(String[] args) {
        Trie trie = new Trie();
        trie.insert("apple");
        trie.insert("app");
        System.out.println(trie.search("app"));  // true
        System.out.println(trie.startsWith("app"));  // true
    }
}`
        }
    }
};

