const hosts = [
  { name: 'web-01', type: 'Web gateway', event: 'Inbound HTTPS', detail: 'Requests arrive at irregular intervals from a mix of client addresses. This matches the public web gateway baseline.' },
  { name: 'relay-02', type: 'Message relay', event: 'Outbound TLS', detail: 'Every 30 seconds, the relay contacts a new external destination. Its approved peers are all internal.' },
  { name: 'db-03', type: 'Database', event: 'Internal backup', detail: 'A burst of reads goes to the approved backup service during its scheduled window.' }
];

export function mountIncident(root, onContainment) {
  const group = root.querySelector('.hosts');
  group.innerHTML = hosts.map(host =>
    `<button type="button" aria-pressed="false">${host.name}</button>`
  ).join('');
  const buttons = [...group.querySelectorAll('button')];
  let selected = 0;
  const action = root.querySelector('#contain-host');
  const feedback = root.querySelector('#incident-feedback');
  const logs = root.querySelector('#incident-log');
  const records = [
    ['09:10:03   Client A → gateway', '09:10:17   Client B → gateway', '09:10:42   Client C → gateway'],
    ['09:10:00   Relay → external peer', '09:10:30   Relay → external peer', '09:11:00   Relay → external peer'],
    ['09:10:00   Backup window opens', '09:10:02   Database → backup', '09:10:51   Snapshot complete']
  ];
  let contained = false;
  function inspect(index) {
    const host = hosts[index];
    selected = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    root.querySelector('#host-heading').textContent = `${host.type} · ${host.event}`;
    logs.textContent = records[index].join('\n');
    root.querySelector('#host-evidence').textContent = host.detail;
    feedback.textContent = contained ? 'Relay isolated. The external connection is blocked. The database can go back to minding its own business.' : '';
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => inspect(i)));
  action.addEventListener('click', () => {
    if (contained) {
      contained = false;
      inspect(0);
    } else if (selected === 1) {
      contained = true;
      feedback.textContent = 'Relay isolated. The external connection is blocked. The database can go back to minding its own business.';
    } else {
      feedback.textContent = 'This traffic matches the host baseline. Compare the other hosts before isolating a service.';
      return;
    }
    action.textContent = contained ? 'Replay incident' : 'Isolate selected host';
    onContainment(contained);
  });
  inspect(0);
}
