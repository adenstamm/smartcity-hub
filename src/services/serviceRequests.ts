import type { ServiceRequest } from '../types';
import { Subject } from '../patterns/Observer';
import { getState } from '../patterns/RequestState';
import { useEffect, useState } from 'react';
import { CURRENT_CITIZEN_ID } from './rsvps';

const storageKey = 'smartcity-service-requests';

class ServiceRequestService extends Subject<ServiceRequest[]> {
  private requests: ServiceRequest[] = [
    {
      requestID: 'R101',
      citizenID: 'C1',
      description: 'Pothole on 5th Ave',
      category: 'Public Works',
      dateSubmitted: '2026-11-01',
      status: 'Submitted',
      history: [],
    },
    {
      requestID: 'R102',
      citizenID: 'C2',
      description: 'Broken streetlight on Elm St',
      category: 'Utilities',
      dateSubmitted: '2026-11-02',
      status: 'Assigned',
      history: [],
    },
    {
      requestID: 'R103',
      citizenID: 'C1',
      description: 'Graffiti at bus stop',
      category: 'Parks & Rec',
      dateSubmitted: '2026-11-03',
      status: 'In Progress',
      history: [],
    },
  ];

  constructor() {
    super();

    // saved requests when available
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === null) return;

      const savedRequests: unknown = JSON.parse(saved);
      const isValid = Array.isArray(savedRequests) && savedRequests.every((request) =>
        request !== null &&
        typeof request === 'object' &&
        typeof request.requestID === 'string' &&
        typeof request.citizenID === 'string' &&
        typeof request.description === 'string' &&
        typeof request.category === 'string' &&
        typeof request.dateSubmitted === 'string' &&
        typeof request.status === 'string'
      );

      if (isValid) {
        // older requests might not have these fields yet
        this.requests = savedRequests.map((request) => ({
          ...request,
          assignedTo: typeof request.assignedTo === 'string' ? request.assignedTo : undefined,
          history: Array.isArray(request.history)
            ? request.history.filter((entry: unknown) =>
                entry !== null &&
                typeof entry === 'object' &&
                'status' in entry &&
                typeof entry.status === 'string' &&
                'changedAt' in entry &&
                typeof entry.changedAt === 'string' &&
                Number.isFinite(Date.parse(entry.changedAt))
              )
            : [],
        }));
      }
    } catch (error) {
      console.warn('Could not load saved service requests. Using starter requests.', error);
    }
  }

  private saveAndNotify(requests: ServiceRequest[]): void {
    // this helps with failed writes, make sure to save first
    
    localStorage.setItem(storageKey, JSON.stringify(requests));
    this.requests = requests;
    this.notify(this.getAll());
  }

  private changeStatus(request: ServiceRequest): ServiceRequest {
    const nextRequest = getState(request).update(request);
    const updatedRequest: ServiceRequest = {
      ...nextRequest,
      history: [
        ...(request.history ?? []),
        { status: nextRequest.status, changedAt: new Date().toISOString() },
      ],
    };

    const updatedRequests = this.requests.map((current) =>
      current.requestID === request.requestID ? updatedRequest : current
    );
    this.saveAndNotify(updatedRequests);
    return updatedRequest;
  }

  getAll(): ServiceRequest[] {
    // spread puts the items into a new array
    // this is a shallow copy, the objects inside are still shared
    return [...this.requests];
  }

  submit(description: string, category: string): ServiceRequest {
    const requestNumbers = this.requests
      .map((request) => Number(request.requestID.slice(1)))
      .filter(Number.isFinite);
    const nextNumber = Math.max(100, ...requestNumbers) + 1;

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    const newRequest: ServiceRequest = {
      requestID: `R${nextNumber}`,
      citizenID: CURRENT_CITIZEN_ID,
      description,
      category,
      dateSubmitted: `${year}-${month}-${day}`,
      status: 'Submitted',
      history: [{ status: 'Submitted', changedAt: today.toISOString() }],
    };

    const updatedRequests = [...this.requests, newRequest];
    this.saveAndNotify(updatedRequests);
    return newRequest;
  }

  assign(requestID: string, assignedTo: string): ServiceRequest {
    const request = this.requests.find((request) => request.requestID === requestID);
    if (!request) {
      throw new Error('Request not found.');
    }
    if (request.status !== 'Submitted') {
      throw new Error('Only submitted requests can be assigned.');
    }

    const trimmedAssignee = assignedTo.trim();
    if (trimmedAssignee.length === 0) {
      throw new Error('Choose a crew or staff member.');
    }

    return this.changeStatus({ ...request, assignedTo: trimmedAssignee });
  }

  advance(requestID: string): ServiceRequest {
    const request = this.requests.find((request) => request.requestID === requestID);
    if (!request) {
      throw new Error('Request not found.');
    }
    if (request.status === 'Resolved') {
      return request;
    }
    if (request.status !== 'Assigned' && request.status !== 'In Progress') {
      throw new Error('Assign the request before advancing its status.');
    }

    return this.changeStatus(request);
  }
}

export const serviceRequestService = new ServiceRequestService(); // this is the actual object

// this is our hook for request updates
export function useServiceRequests(): ServiceRequest[] {
  const [requests, setServiceRequests] = useState(() => serviceRequestService.getAll());

  useEffect(() => serviceRequestService.subscribe(setServiceRequests), []);

  return requests;
}
