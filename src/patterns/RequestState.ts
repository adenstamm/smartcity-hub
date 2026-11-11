import type { ServiceRequest } from '../types';

// State pattern (Phase II, Design Pattern 1).
// Each status is its own class that knows its name and what comes next,
// instead of ServiceRequest using a big switch statement on a string.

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
  update(request: ServiceRequest) { return request; } // final state: nothing changes
}

// Turns the status text stored on a request into its state object.
export function getState(request: ServiceRequest): RequestState {
  switch (request.status) {
    case 'Assigned': return new AssignedState();
    case 'In Progress': return new InProgressState();
    case 'Resolved': return new ResolvedState();
    default: return new SubmittedState();
  }
}
