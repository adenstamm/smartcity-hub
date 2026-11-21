import type { ServiceRequest } from '../types';

// state pattern from phase ii, pattern 1
// each status has its own class and knows what comes next

export interface RequestState {
  getStatus(): string;
  update(request: ServiceRequest): ServiceRequest;
}

export class SubmittedState implements RequestState {
  getStatus() { return 'Submitted'; }
  update(request: ServiceRequest) { return { ...request, status: new AssignedState().getStatus() }; }
}

export class AssignedState implements RequestState {
  getStatus() { return 'Assigned'; }
  update(request: ServiceRequest) { return { ...request, status: new InProgressState().getStatus() }; }
}

export class InProgressState implements RequestState {
  getStatus() { return 'In Progress'; }
  update(request: ServiceRequest) { return { ...request, status: new ResolvedState().getStatus() }; }
}

export class ResolvedState implements RequestState {
  getStatus() { return 'Resolved'; }
  update(request: ServiceRequest) { return request; } // already resolved so nothing changes
}

// pick the state class for the request's current status
export function getState(request: ServiceRequest): RequestState {
  switch (request.status) {
    case 'Assigned': return new AssignedState();
    case 'In Progress': return new InProgressState();
    case 'Resolved': return new ResolvedState();
    default: return new SubmittedState();
  }
}
