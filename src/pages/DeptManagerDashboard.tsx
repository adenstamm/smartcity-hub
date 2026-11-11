import { useEffect, useState } from 'react';
import { getServiceRequests } from '../services/api';
import type { ServiceRequest } from '../types';
import { getState } from '../patterns/RequestState';

export default function DeptManagerDashboard() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);

  useEffect(() => {
    getServiceRequests().then(setRequests);
  }, []);

  // Ask the request's current state object to move it to the next state
  const advance = (requestID: string) => {
    setRequests((current) =>
      current.map((r) => (r.requestID === requestID ? getState(r).update(r) : r))
    );
  };

  return (
    <section>
      <h1>Department Manager Dashboard</h1>
      <p className="muted">View service requests, assign tasks, and update request statuses.</p>
      <table>
        <thead>
          <tr><th>ID</th><th>Description</th><th>Category</th><th>Submitted</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r.requestID}>
              <td>{r.requestID}</td>
              <td>{r.description}</td>
              <td>{r.category}</td>
              <td>{r.dateSubmitted}</td>
              <td><span className="tag">{r.status}</span></td>
              <td>
                <button onClick={() => advance(r.requestID)} disabled={r.status === 'Resolved'}>
                  {r.status === 'Resolved' ? 'Done' : 'Next status'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
