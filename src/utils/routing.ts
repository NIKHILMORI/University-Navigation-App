// src/utils/routing.ts
export interface Point {
  lat: number;
  lng: number;
}

export interface GraphNode extends Point {
  id: string;
  neighbors: { [nodeId: string]: number }; // connected node ID and distance in meters
}

// Calculate distance in meters between two lat/lng coordinates
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3;
  const p1 = lat1 * Math.PI/180;
  const p2 = lat2 * Math.PI/180;
  const dp = (lat2-lat1) * Math.PI/180;
  const dl = (lon2-lon1) * Math.PI/180;

  const a = Math.sin(dp/2) * Math.sin(dp/2) +
          Math.cos(p1) * Math.cos(p2) *
          Math.sin(dl/2) * Math.sin(dl/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; 
}

// Custom defined roadmap nodes based on the reference image of VGEC
// This defines the network of walkable "blue roads" 
const roadNodes: { [id: string]: Point } = {
  gate: { lat: 23.10425, lng: 72.59400 },
  main_junction: { lat: 23.10550, lng: 72.59440 }, // North from gate
  gtu_junction: { lat: 23.10570, lng: 72.59390 }, // Branch left
  gtu_node: { lat: 23.10588, lng: 72.59372 }, // GTU building
  
  circle_south: { lat: 23.10640, lng: 72.59495 }, // Between A & B
  circle_east: { lat: 23.10690, lng: 72.59560 }, // Near parking/hostels
  circle_north: { lat: 23.10745, lng: 72.59495 }, // Top of circle M/N/W
  circle_west: { lat: 23.10690, lng: 72.59430 }, // Left side E
  
  circle_center: { lat: 23.10690, lng: 72.59495 }, // Cross roads in circle
  
  hostel_approach: { lat: 23.10720, lng: 72.59600 }, // Approach to hostels
  bh1: { lat: 23.10734, lng: 72.59327 }, 
  bh2: { lat: 23.10789, lng: 72.59344 },
  
  amenity_junction: { lat: 23.10790, lng: 72.59470 }, // Path towards N and W
  n_node: { lat: 23.10803, lng: 72.59409 },
  w_node: { lat: 23.10807, lng: 72.59526 },
  m_node: { lat: 23.10816, lng: 72.59470 }
};

// Define edges between these nodes
const edges: [string, string][] = [
  ['gate', 'main_junction'],
  ['main_junction', 'gtu_junction'],
  ['gtu_junction', 'gtu_node'],
  
  ['main_junction', 'circle_south'],
  
  // Perimeter of the circle
  ['circle_south', 'circle_east'],
  ['circle_east', 'circle_north'],
  ['circle_north', 'circle_west'],
  ['circle_west', 'circle_south'],
  
  // Inside the circle cross roads
  ['circle_south', 'circle_center'],
  ['circle_east', 'circle_center'],
  ['circle_north', 'circle_center'],
  ['circle_west', 'circle_center'],
  
  // Extensions to blocks/hostels
  ['circle_east', 'hostel_approach'],
  ['circle_north', 'amenity_junction'],
  ['amenity_junction', 'n_node'],
  ['amenity_junction', 'w_node'],
  ['amenity_junction', 'm_node'],
  
  ['circle_west', 'bh1'],
  ['bh1', 'bh2']
];

// Build the graph
export const campusGraph: { [id: string]: GraphNode } = {};

for (const [id, point] of Object.entries(roadNodes)) {
  campusGraph[id] = { id, lat: point.lat, lng: point.lng, neighbors: {} };
}

for (const [a, b] of edges) {
  const nodeA = campusGraph[a];
  const nodeB = campusGraph[b];
  const dist = calculateDistance(nodeA.lat, nodeA.lng, nodeB.lat, nodeB.lng);
  nodeA.neighbors[b] = dist;
  nodeB.neighbors[a] = dist;
}

// Find closest node on the graph to a given point
function findClosestNode(point: Point): string {
  let closestId = '';
  let minDistance = Infinity;
  for (const node of Object.values(campusGraph)) {
    const dist = calculateDistance(point.lat, point.lng, node.lat, node.lng);
    if (dist < minDistance) {
      minDistance = dist;
      closestId = node.id;
    }
  }
  return closestId;
}

// Dijkstra's algorithm for shortest path in the graph
export function getRoutePath(startPos: Point, endPos: Point): { path: Point[], totalDistance: number } {
  const startNodeId = findClosestNode(startPos);
  const endNodeId = findClosestNode(endPos);
  
  const distances: { [id: string]: number } = {};
  const previous: { [id: string]: string | null } = {};
  const queue = new Set<string>();

  for (const id in campusGraph) {
    distances[id] = Infinity;
    previous[id] = null;
    queue.add(id);
  }
  distances[startNodeId] = 0;

  while (queue.size > 0) {
    // Find node in queue with smallest distance
    let current = '';
    let minD = Infinity;
    for (const id of queue) {
      if (distances[id] < minD) {
        minD = distances[id];
        current = id;
      }
    }

    if (!current || distances[current] === Infinity) break;
    if (current === endNodeId) break;

    queue.delete(current);

    for (const [neighbor, dist] of Object.entries(campusGraph[current].neighbors)) {
      if (!queue.has(neighbor)) continue;
      
      const alt = distances[current] + dist;
      if (alt < distances[neighbor]) {
        distances[neighbor] = alt;
        previous[neighbor] = current;
      }
    }
  }

  // Backtrack to get path
  const path: Point[] = [];
  let curr: string | null = endNodeId;
  while (curr) {
    path.unshift({ lat: campusGraph[curr].lat, lng: campusGraph[curr].lng });
    curr = previous[curr];
  }

  // To make it fully connect, add the actual start and end positions to the ends of the road graph
  const fullPath = [startPos, ...path, endPos];
  
  // Calculate final accurate distance
  let totalDistance = 0;
  for (let i = 0; i < fullPath.length - 1; i++) {
    totalDistance += calculateDistance(fullPath[i].lat, fullPath[i].lng, fullPath[i+1].lat, fullPath[i+1].lng);
  }

  return { path: fullPath, totalDistance };
}
