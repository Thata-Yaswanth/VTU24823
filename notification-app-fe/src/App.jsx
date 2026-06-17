import React, { useEffect, useState } from 'react';

function App() {
  const [logs, setLogs] = useState([]);

  const fetchTelemetry = () => {
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => { if (data.logs) setLogs(data.logs); })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchTelemetry();
  }, []);

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', backgroundColor: '#f4f6f9', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2>Notification Telemetry Portal</h2>
        <p>Running successfully on Port 3000</p>
        <button onClick={fetchTelemetry} style={{ padding: '10px 20px', background: '#3498db', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          🔄 Refresh Logs
        </button>
      </header>

      <main style={{ maxWidth: '900px', margin: '0 auto', background: '#fff', padding: '20px', borderRadius: '8px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '12px' }}>Timestamp</th>
              <th style={{ padding: '12px' }}>Log ID</th>
              <th style={{ padding: '12px' }}>Message</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px', color: '#e67e22' }}>{log.timestamp}</td>
                <td style={{ padding: '12px', fontFamily: 'monospace', color: '#27ae60' }}>{log.id}</td>
                <td style={{ padding: '12px' }}>{log.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default App;
