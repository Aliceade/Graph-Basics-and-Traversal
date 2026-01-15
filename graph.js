class Graph {
    constructor() {
        // We use a Map or a plain Object to store the Adjacency List
        // Structure: { "A": ["B", "C"], "B": ["A"], ... }
        this.adjacencyList = {};
    }

    // --- BASIC OPERATIONS ---

    addVertex(vertex) {
        // Only add if it doesn't exist to avoid overwriting data
        if (!this.adjacencyList[vertex]) {
            this.adjacencyList[vertex] = [];
        }
    }

    addEdge(vertex1, vertex2, isDirected = false) {
        // Ensure vertices exist before connecting them
        if (!this.adjacencyList[vertex1]) this.addVertex(vertex1);
        if (!this.adjacencyList[vertex2]) this.addVertex(vertex2);

        // Connect V1 -> V2
        this.adjacencyList[vertex1].push(vertex2);

        // If NOT directed (undirected), also connect V2 -> V1
        if (!isDirected) {
            this.adjacencyList[vertex2].push(vertex1);
        }
    }

    removeEdge(vertex1, vertex2) {
        if (this.adjacencyList[vertex1]) {
            this.adjacencyList[vertex1] = this.adjacencyList[vertex1].filter(
                v => v !== vertex2
            );
        }
        if (this.adjacencyList[vertex2]) {
            this.adjacencyList[vertex2] = this.adjacencyList[vertex2].filter(
                v => v !== vertex1
            );
        }
    }

    printGraph() {
        console.log("--- Current Graph ---");
        for (let vertex in this.adjacencyList) {
            console.log(`${vertex} -> ${this.adjacencyList[vertex].join(", ")}`);
        }
        console.log("---------------------");
    }

    // --- TRAVERSAL ALGORITHMS ---

    // Breadth-First Search (Uses a Queue)
    bfs(start) {
        const queue = [start];
        const result = [];
        const visited = {};

        // Mark start as visited
        visited[start] = true;

        while (queue.length > 0) {
            // Remove from front (First-In, First-Out)
            const currentVertex = queue.shift();
            result.push(currentVertex);

            // Check all neighbors
            this.adjacencyList[currentVertex].forEach(neighbor => {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.push(neighbor); // Add to back of line
                }
            });
        }
        return result;
    }

    // Depth-First Search (Uses Recursion)
    dfs(start) {
        const result = [];
        const visited = {};
        const adjacencyList = this.adjacencyList; // Reference for helper function

        // Helper function for recursion
        (function dfsHelper(vertex) {
            if (!vertex) return;

            visited[vertex] = true;
            result.push(vertex);

            adjacencyList[vertex].forEach(neighbor => {
                if (!visited[neighbor]) {
                    dfsHelper(neighbor);
                }
            });
        })(start);

        return result;
    }
}

// --- STEP 5: TESTING ---

const myGraph = new Graph();

// 1. Add Vertices and Edges
console.log("Adding edges...");
myGraph.addEdge("A", "B"); // Undirected
myGraph.addEdge("A", "C");
myGraph.addEdge("B", "D");
myGraph.addEdge("C", "E");
myGraph.addEdge("D", "E");
myGraph.addEdge("D", "F");
myGraph.addEdge("E", "F");

// 2. Print the Graph Structure
myGraph.printGraph();

// 3. Test BFS (Should go wide: A, B, C...)
console.log("BFS Traversal starting from 'A':");
console.log(myGraph.bfs("A")); 
// Expected similar to: [ 'A', 'B', 'C', 'D', 'E', 'F' ]

// 4. Test DFS (Should go deep: A, B, D...)
console.log("\nDFS Traversal starting from 'A':");
console.log(myGraph.dfs("A"));
// Expected similar to: [ 'A', 'B', 'D', 'E', 'C', 'F' ] (Order depends on edge insertion)