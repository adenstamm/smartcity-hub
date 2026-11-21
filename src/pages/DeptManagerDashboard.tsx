import { useState } from 'react';
import { serviceRequestService, useServiceRequests } from '../services/serviceRequests';

// example crews and staff for each department
const crewsByDepartment: Record<string, string[]> = {
  'Public Works': ['Road Maintenance Crew', 'Street Cleaning Crew'],
  Utilities: ['Water Maintenance Crew', 'Streetlight Crew'],
  'Parks & Rec': ['Park Maintenance Crew', 'Recreation Staff'],
};

export default function DeptManagerDashboard() {
  const requests = useServiceRequests();
  const [department, setDepartment] = useState('All');
  const [selectedAssignees, setSelectedAssignees] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');

  const filteredRequests = requests.filter((request) =>
    department === 'All' || request.category === department
  );

  const selectAssignee = (requestID: string, assignee: string) => {
    setSelectedAssignees((current) => ({ ...current, [requestID]: assignee }));
  };

  const assign = (requestID: string) => {
    try {
      const request = serviceRequestService.assign(requestID, selectedAssignees[requestID] ?? '');
      setMessage(`Request ${request.requestID} assigned to ${request.assignedTo}.`);
    } catch {
      setMessage('Could not save the assignment. Please try again.');
    }
  };

  const advance = (requestID: string) => {
    try {
      const request = serviceRequestService.advance(requestID);
      setMessage(`Request ${request.requestID} is now ${request.status}.`);
    } catch {
      setMessage('Could not update this request. Please try again.');
    }
  };

  return (
    <section>
      <h1>Department Manager Dashboard</h1>
      <p className="muted">View service requests, assign tasks, and update request statuses.</p>
      <div className="filters">
        <label htmlFor="department-filter">Department</label>
        <select
          id="department-filter"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          <option value="All">All departments</option>
          <option value="Public Works">Public Works</option>
          <option value="Utilities">Utilities</option>
          <option value="Parks & Rec">Parks & Rec</option>
        </select>
      </div>
      <p role="status">{message}</p>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Description</th><th>Department</th><th>Submitted</th>
              <th>Assigned to</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.length === 0 ? (
              <tr><td colSpan={7}>No service requests for this department.</td></tr>
            ) : filteredRequests.map((request) => (
              <tr key={request.requestID}>
                <td>{request.requestID}</td>
                <td>{request.description}</td>
                <td>{request.category}</td>
                <td>{request.dateSubmitted}</td>
                <td>
                  {request.status === 'Submitted' ? (
                    <select
                      aria-label={`Crew or staff for ${request.requestID}`}
                      value={selectedAssignees[request.requestID] ?? ''}
                      onChange={(event) => selectAssignee(request.requestID, event.target.value)}
                    >
                      <option value="">Choose crew or staff</option>
                      {(crewsByDepartment[request.category] ?? []).map((crew) => (
                        <option key={crew} value={crew}>{crew}</option>
                      ))}
                    </select>
                  ) : (request.assignedTo || 'Not recorded')}
                </td>
                <td><span className="tag">{request.status}</span></td>
                <td>
                  {request.status === 'Submitted' ? (
                    <button
                      type="button"
                      onClick={() => assign(request.requestID)}
                      disabled={!selectedAssignees[request.requestID]}
                    >
                      Assign
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => advance(request.requestID)}
                      disabled={request.status === 'Resolved'}
                    >
                      {request.status === 'Resolved' ? 'Done' : 'Next status'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
