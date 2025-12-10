// Visualization functions for each data structure
const visualizations = {
    array: {
        data: [10, 20, 30, 40, 50],
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="number" class="control-input" id="array-value" placeholder="Value" value="60">
                <button class="control-btn" onclick="visualizations.array.addElement()">Add</button>
                <button class="control-btn" onclick="visualizations.array.removeElement()">Remove Last</button>
                <button class="control-btn" onclick="visualizations.array.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const cellWidth = 80;
            const cellHeight = 60;
            const startX = 50;
            const startY = 150;
            
            // Draw array elements
            this.data.forEach((value, index) => {
                const x = startX + index * (cellWidth + 10);
                const y = startY;
                
                // Draw cell
                ctx.fillStyle = '#6366f1';
                ctx.fillRect(x, y, cellWidth, cellHeight);
                
                // Draw border
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, cellWidth, cellHeight);
                
                // Draw value
                ctx.fillStyle = '#ffffff';
                ctx.font = '20px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(value, x + cellWidth / 2, y + cellHeight / 2 + 7);
                
                // Draw index
                ctx.fillStyle = '#94a3b8';
                ctx.font = '14px Arial';
                ctx.fillText(`[${index}]`, x + cellWidth / 2, y + cellHeight + 20);
            });
        },
        addElement: function() {
            const input = document.getElementById('array-value');
            const value = parseInt(input.value);
            if (!isNaN(value)) {
                this.data.push(value);
                this.draw();
            }
        },
        removeElement: function() {
            if (this.data.length > 0) {
                this.data.pop();
                this.draw();
            }
        },
        reset: function() {
            this.data = [10, 20, 30, 40, 50];
            this.draw();
        }
    },
    
    linkedlist: {
        data: [{value: 10, next: 1}, {value: 20, next: 2}, {value: 30, next: null}],
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="number" class="control-input" id="ll-value" placeholder="Value" value="40">
                <button class="control-btn" onclick="visualizations.linkedlist.addNode()">Add Node</button>
                <button class="control-btn" onclick="visualizations.linkedlist.removeNode()">Remove First</button>
                <button class="control-btn" onclick="visualizations.linkedlist.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const nodeWidth = 80;
            const nodeHeight = 50;
            const startX = 50;
            const startY = 150;
            const spacing = 120;
            
            this.data.forEach((node, index) => {
                const x = startX + index * spacing;
                const y = startY;
                
                // Draw node
                ctx.fillStyle = '#6366f1';
                ctx.fillRect(x, y, nodeWidth, nodeHeight);
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, nodeWidth, nodeHeight);
                
                // Draw value
                ctx.fillStyle = '#ffffff';
                ctx.font = '18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(node.value, x + nodeWidth / 2, y + nodeHeight / 2 + 6);
                
                // Draw arrow
                if (index < this.data.length - 1) {
                    const arrowX = x + nodeWidth;
                    const arrowY = y + nodeHeight / 2;
                    ctx.strokeStyle = '#10b981';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(arrowX, arrowY);
                    ctx.lineTo(arrowX + spacing - nodeWidth, arrowY);
                    ctx.stroke();
                    
                    // Arrowhead
                    ctx.beginPath();
                    ctx.moveTo(arrowX + spacing - nodeWidth - 5, arrowY - 5);
                    ctx.lineTo(arrowX + spacing - nodeWidth, arrowY);
                    ctx.lineTo(arrowX + spacing - nodeWidth - 5, arrowY + 5);
                    ctx.stroke();
                } else {
                    // Draw NULL
                    ctx.fillStyle = '#94a3b8';
                    ctx.font = '14px Arial';
                    ctx.fillText('NULL', x + nodeWidth + 20, y + nodeHeight / 2 + 5);
                }
            });
        },
        addNode: function() {
            const input = document.getElementById('ll-value');
            const value = parseInt(input.value);
            if (!isNaN(value)) {
                this.data.push({value: value, next: null});
                if (this.data.length > 1) {
                    this.data[this.data.length - 2].next = this.data.length - 1;
                }
                this.draw();
            }
        },
        removeNode: function() {
            if (this.data.length > 0) {
                this.data.shift();
                this.draw();
            }
        },
        reset: function() {
            this.data = [{value: 10, next: 1}, {value: 20, next: 2}, {value: 30, next: null}];
            this.draw();
        }
    },
    
    stack: {
        data: [30, 20, 10],
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="number" class="control-input" id="stack-value" placeholder="Value" value="40">
                <button class="control-btn" onclick="visualizations.stack.push()">Push</button>
                <button class="control-btn" onclick="visualizations.stack.pop()">Pop</button>
                <button class="control-btn" onclick="visualizations.stack.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const cellWidth = 100;
            const cellHeight = 50;
            const startX = canvas.width / 2 - cellWidth / 2;
            const startY = 300;
            
            // Draw stack label
            ctx.fillStyle = '#94a3b8';
            ctx.font = '16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('TOP', startX + cellWidth / 2, startY - 20);
            
            // Draw stack elements (bottom to top)
            this.data.forEach((value, index) => {
                const y = startY - index * (cellHeight + 5);
                
                ctx.fillStyle = '#6366f1';
                ctx.fillRect(startX, y, cellWidth, cellHeight);
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.strokeRect(startX, y, cellWidth, cellHeight);
                
                ctx.fillStyle = '#ffffff';
                ctx.font = '20px Arial';
                ctx.fillText(value, startX + cellWidth / 2, y + cellHeight / 2 + 7);
            });
        },
        push: function() {
            const input = document.getElementById('stack-value');
            const value = parseInt(input.value);
            if (!isNaN(value)) {
                this.data.push(value);
                this.draw();
            }
        },
        pop: function() {
            if (this.data.length > 0) {
                this.data.pop();
                this.draw();
            }
        },
        reset: function() {
            this.data = [30, 20, 10];
            this.draw();
        }
    },
    
    queue: {
        data: [10, 20, 30],
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="number" class="control-input" id="queue-value" placeholder="Value" value="40">
                <button class="control-btn" onclick="visualizations.queue.enqueue()">Enqueue</button>
                <button class="control-btn" onclick="visualizations.queue.dequeue()">Dequeue</button>
                <button class="control-btn" onclick="visualizations.queue.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const cellWidth = 80;
            const cellHeight = 60;
            const startX = 100;
            const startY = 150;
            
            // Draw labels
            ctx.fillStyle = '#94a3b8';
            ctx.font = '16px Arial';
            ctx.fillText('FRONT', startX, startY - 30);
            ctx.fillText('REAR', startX + (this.data.length - 1) * (cellWidth + 10), startY - 30);
            
            // Draw queue elements
            this.data.forEach((value, index) => {
                const x = startX + index * (cellWidth + 10);
                const y = startY;
                
                ctx.fillStyle = '#6366f1';
                ctx.fillRect(x, y, cellWidth, cellHeight);
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, cellWidth, cellHeight);
                
                ctx.fillStyle = '#ffffff';
                ctx.font = '20px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(value, x + cellWidth / 2, y + cellHeight / 2 + 7);
            });
        },
        enqueue: function() {
            const input = document.getElementById('queue-value');
            const value = parseInt(input.value);
            if (!isNaN(value)) {
                this.data.push(value);
                this.draw();
            }
        },
        dequeue: function() {
            if (this.data.length > 0) {
                this.data.shift();
                this.draw();
            }
        },
        reset: function() {
            this.data = [10, 20, 30];
            this.draw();
        }
    },
    
    tree: {
        data: {value: 1, children: [
            {value: 2, children: [{value: 4, children: []}, {value: 5, children: []}]},
            {value: 3, children: [{value: 6, children: []}, {value: 7, children: []}]}
        ]},
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <button class="control-btn" onclick="visualizations.tree.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            this.drawNode(this.data, canvas.width / 2, 50, canvas.width / 4, 0);
        },
        drawNode: function(node, x, y, offsetX, level) {
            const ctx = this.ctx;
            const radius = 25;
            const levelHeight = 80;
            
            // Draw connections to children
            if (node.children && node.children.length > 0) {
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                node.children.forEach((child, index) => {
                    const childX = x + (index - (node.children.length - 1) / 2) * offsetX;
                    const childY = y + levelHeight;
                    ctx.beginPath();
                    ctx.moveTo(x, y + radius);
                    ctx.lineTo(childX, childY - radius);
                    ctx.stroke();
                });
            }
            
            // Draw node
            ctx.fillStyle = '#6366f1';
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw value
            ctx.fillStyle = '#ffffff';
            ctx.font = '18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(node.value, x, y + 6);
            
            // Draw children
            if (node.children && node.children.length > 0) {
                node.children.forEach((child, index) => {
                    const childX = x + (index - (node.children.length - 1) / 2) * offsetX;
                    const childY = y + levelHeight;
                    this.drawNode(child, childX, childY, offsetX / 2, level + 1);
                });
            }
        },
        reset: function() {
            this.data = {value: 1, children: [
                {value: 2, children: [{value: 4, children: []}, {value: 5, children: []}]},
                {value: 3, children: [{value: 6, children: []}, {value: 7, children: []}]}
            ]};
            this.draw();
        }
    },
    
    bst: {
        data: {value: 5, left: {value: 3, left: {value: 2, left: null, right: null}, right: {value: 4, left: null, right: null}}, right: {value: 7, left: {value: 6, left: null, right: null}, right: {value: 8, left: null, right: null}}},
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="number" class="control-input" id="bst-value" placeholder="Value" value="9">
                <button class="control-btn" onclick="visualizations.bst.insert()">Insert</button>
                <button class="control-btn" onclick="visualizations.bst.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            this.drawNode(this.data, canvas.width / 2, 50, canvas.width / 3, 0);
        },
        drawNode: function(node, x, y, offsetX, level) {
            if (!node) return;
            const ctx = this.ctx;
            const radius = 25;
            const levelHeight = 80;
            
            // Draw connections
            if (node.left) {
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x, y + radius);
                ctx.lineTo(x - offsetX, y + levelHeight - radius);
                ctx.stroke();
            }
            if (node.right) {
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x, y + radius);
                ctx.lineTo(x + offsetX, y + levelHeight - radius);
                ctx.stroke();
            }
            
            // Draw node
            ctx.fillStyle = '#6366f1';
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw value
            ctx.fillStyle = '#ffffff';
            ctx.font = '18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(node.value, x, y + 6);
            
            // Draw children
            if (node.left) this.drawNode(node.left, x - offsetX, y + levelHeight, offsetX / 1.5, level + 1);
            if (node.right) this.drawNode(node.right, x + offsetX, y + levelHeight, offsetX / 1.5, level + 1);
        },
        insert: function() {
            const input = document.getElementById('bst-value');
            const value = parseInt(input.value);
            if (!isNaN(value)) {
                this.insertNode(this.data, value);
                this.draw();
            }
        },
        insertNode: function(node, value) {
            if (value < node.value) {
                if (!node.left) {
                    node.left = {value: value, left: null, right: null};
                } else {
                    this.insertNode(node.left, value);
                }
            } else {
                if (!node.right) {
                    node.right = {value: value, left: null, right: null};
                } else {
                    this.insertNode(node.right, value);
                }
            }
        },
        reset: function() {
            this.data = {value: 5, left: {value: 3, left: {value: 2, left: null, right: null}, right: {value: 4, left: null, right: null}}, right: {value: 7, left: {value: 6, left: null, right: null}, right: {value: 8, left: null, right: null}}};
            this.draw();
        }
    },
    
    heap: {
        data: [50, 30, 40, 20, 10],
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="number" class="control-input" id="heap-value" placeholder="Value" value="35">
                <button class="control-btn" onclick="visualizations.heap.insert()">Insert</button>
                <button class="control-btn" onclick="visualizations.heap.extractMax()">Extract Max</button>
                <button class="control-btn" onclick="visualizations.heap.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw as array representation
            const cellWidth = 70;
            const cellHeight = 50;
            const startX = 50;
            const startY = 150;
            
            this.data.forEach((value, index) => {
                const x = startX + index * (cellWidth + 10);
                const y = startY;
                
                ctx.fillStyle = '#6366f1';
                ctx.fillRect(x, y, cellWidth, cellHeight);
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, cellWidth, cellHeight);
                
                ctx.fillStyle = '#ffffff';
                ctx.font = '18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(value, x + cellWidth / 2, y + cellHeight / 2 + 6);
            });
            
            // Draw label
            ctx.fillStyle = '#94a3b8';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Max Heap (Array Representation)', canvas.width / 2, startY - 30);
        },
        insert: function() {
            const input = document.getElementById('heap-value');
            const value = parseInt(input.value);
            if (!isNaN(value)) {
                this.data.push(value);
                this.heapifyUp();
                this.draw();
            }
        },
        heapifyUp: function() {
            let index = this.data.length - 1;
            while (index > 0) {
                const parent = Math.floor((index - 1) / 2);
                if (this.data[parent] >= this.data[index]) break;
                [this.data[parent], this.data[index]] = [this.data[index], this.data[parent]];
                index = parent;
            }
        },
        extractMax: function() {
            if (this.data.length === 0) return;
            if (this.data.length === 1) {
                this.data.pop();
                this.draw();
                return;
            }
            this.data[0] = this.data.pop();
            this.heapifyDown();
            this.draw();
        },
        heapifyDown: function() {
            let index = 0;
            while (true) {
                let largest = index;
                const left = 2 * index + 1;
                const right = 2 * index + 2;
                
                if (left < this.data.length && this.data[left] > this.data[largest]) {
                    largest = left;
                }
                if (right < this.data.length && this.data[right] > this.data[largest]) {
                    largest = right;
                }
                if (largest === index) break;
                [this.data[index], this.data[largest]] = [this.data[largest], this.data[index]];
                index = largest;
            }
        },
        reset: function() {
            this.data = [50, 30, 40, 20, 10];
            this.draw();
        }
    },
    
    hashtable: {
        data: [['apple', 5], ['banana', 3], ['cherry', 8]],
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="text" class="control-input" id="hash-key" placeholder="Key" value="date">
                <input type="number" class="control-input" id="hash-value" placeholder="Value" value="12">
                <button class="control-btn" onclick="visualizations.hashtable.insert()">Insert</button>
                <button class="control-btn" onclick="visualizations.hashtable.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const cellWidth = 120;
            const cellHeight = 60;
            const startX = 50;
            const startY = 150;
            
            this.data.forEach((pair, index) => {
                const x = startX + index * (cellWidth + 20);
                const y = startY;
                
                ctx.fillStyle = '#6366f1';
                ctx.fillRect(x, y, cellWidth, cellHeight);
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.strokeRect(x, y, cellWidth, cellHeight);
                
                ctx.fillStyle = '#ffffff';
                ctx.font = '16px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(`${pair[0]}: ${pair[1]}`, x + cellWidth / 2, y + cellHeight / 2 + 6);
            });
        },
        insert: function() {
            const keyInput = document.getElementById('hash-key');
            const valueInput = document.getElementById('hash-value');
            const key = keyInput.value;
            const value = parseInt(valueInput.value);
            if (key && !isNaN(value)) {
                this.data.push([key, value]);
                this.draw();
            }
        },
        reset: function() {
            this.data = [['apple', 5], ['banana', 3], ['cherry', 8]];
            this.draw();
        }
    },
    
    graph: {
        data: {
            nodes: [
                {id: 0, x: 100, y: 100},
                {id: 1, x: 250, y: 100},
                {id: 2, x: 100, y: 200},
                {id: 3, x: 250, y: 200}
            ],
            edges: [[0, 1], [0, 2], [1, 3], [2, 3]]
        },
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <button class="control-btn" onclick="visualizations.graph.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const radius = 25;
            
            // Draw edges
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 2;
            this.data.edges.forEach(([from, to]) => {
                const fromNode = this.data.nodes[from];
                const toNode = this.data.nodes[to];
                ctx.beginPath();
                ctx.moveTo(fromNode.x, fromNode.y);
                ctx.lineTo(toNode.x, toNode.y);
                ctx.stroke();
            });
            
            // Draw nodes
            this.data.nodes.forEach(node => {
                ctx.fillStyle = '#6366f1';
                ctx.beginPath();
                ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
                ctx.fill();
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                ctx.stroke();
                
                ctx.fillStyle = '#ffffff';
                ctx.font = '18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(node.id, node.x, node.y + 6);
            });
        },
        reset: function() {
            this.data = {
                nodes: [
                    {id: 0, x: 100, y: 100},
                    {id: 1, x: 250, y: 100},
                    {id: 2, x: 100, y: 200},
                    {id: 3, x: 250, y: 200}
                ],
                edges: [[0, 1], [0, 2], [1, 3], [2, 3]]
            };
            this.draw();
        }
    },
    
    trie: {
        data: {char: 'ROOT', children: [
            {char: 'a', children: [
                {char: 'p', children: [
                    {char: 'p', children: [
                        {char: 'l', children: [
                            {char: 'e', children: [], isEnd: true}
                        ]}
                    ], isEnd: true}
                ]}
            ]}
        ]},
        init: function(canvas, controlsDiv) {
            const ctx = canvas.getContext('2d');
            this.canvas = canvas;
            this.ctx = ctx;
            this.controlsDiv = controlsDiv;
            this.setupControls();
            this.draw();
        },
        setupControls: function() {
            this.controlsDiv.innerHTML = `
                <input type="text" class="control-input" id="trie-word" placeholder="Word" value="app">
                <button class="control-btn" onclick="visualizations.trie.insert()">Insert Word</button>
                <button class="control-btn" onclick="visualizations.trie.reset()">Reset</button>
            `;
        },
        draw: function() {
            const ctx = this.ctx;
            const canvas = this.canvas;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            this.drawNode(this.data, canvas.width / 2, 50, canvas.width / 3, 0);
        },
        drawNode: function(node, x, y, offsetX, level) {
            const ctx = this.ctx;
            const radius = 20;
            const levelHeight = 60;
            
            // Draw connections
            if (node.children && node.children.length > 0) {
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = 2;
                node.children.forEach((child, index) => {
                    const childX = x + (index - (node.children.length - 1) / 2) * offsetX;
                    const childY = y + levelHeight;
                    ctx.beginPath();
                    ctx.moveTo(x, y + radius);
                    ctx.lineTo(childX, childY - radius);
                    ctx.stroke();
                });
            }
            
            // Draw node
            ctx.fillStyle = node.isEnd ? '#10b981' : '#6366f1';
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw character
            ctx.fillStyle = '#ffffff';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(node.char, x, y + 5);
            
            // Draw children
            if (node.children && node.children.length > 0) {
                node.children.forEach((child, index) => {
                    const childX = x + (index - (node.children.length - 1) / 2) * offsetX;
                    const childY = y + levelHeight;
                    this.drawNode(child, childX, childY, offsetX / 1.5, level + 1);
                });
            }
        },
        insert: function() {
            const input = document.getElementById('trie-word');
            const word = input.value.toLowerCase();
            if (word) {
                this.insertWord(this.data, word, 0);
                this.draw();
            }
        },
        insertWord: function(node, word, index) {
            if (index === word.length) {
                node.isEnd = true;
                return;
            }
            const char = word[index];
            let child = node.children.find(c => c.char === char);
            if (!child) {
                child = {char: char, children: [], isEnd: false};
                node.children.push(child);
            }
            this.insertWord(child, word, index + 1);
        },
        reset: function() {
            this.data = {char: 'ROOT', children: [
                {char: 'a', children: [
                    {char: 'p', children: [
                        {char: 'p', children: [
                            {char: 'l', children: [
                                {char: 'e', children: [], isEnd: true}
                            ]}
                        ], isEnd: true}
                    ]}
                ]}
            ]};
            this.draw();
        }
    }
};

