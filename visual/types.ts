export interface ElementProps {
  tag: keyof HTMLElementTagNameMap;
  props: any;
  parent?: HTMLElement;
}

export interface Point {
    x: number;
    y: number;
}


export interface Order {
    id: number;
    pickup: Point;
    delivery: Point;
    weight: number;
}

export interface RouteStep {
    action: 'move' | 'pickup' | 'delivery' | 'refuel';
    coord: Point;
    currentFuel: number;
    currentLoad: number;
}

export interface OptimizationResult {
    status: string;
    data: any;
}