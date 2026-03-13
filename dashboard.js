// Function to render all saved opportunities
function renderDashboard() {
  chrome.storage.local.get({ opportunities: [] }, (result) => {
    const tableBody = document.getElementById('opportunity-table');
    tableBody.innerHTML = ''; // Clear previous rows
    const opportunities = result.opportunities || [];

    opportunities.forEach(op => {
      const row = document.createElement('tr');

      // Title
      const titleCell = document.createElement('td');
      titleCell.textContent = op.title;
      row.appendChild(titleCell);

      // URL
      const urlCell = document.createElement('td');
      if(op.url) {
        const link = document.createElement('a');
        link.href = op.url;
        link.target = "_blank";
        link.textContent = op.url;
        urlCell.appendChild(link);
      }
      row.appendChild(urlCell);

      // Notes
      const notesCell = document.createElement('td');
      notesCell.textContent = op.notes;
      row.appendChild(notesCell);

      tableBody.appendChild(row);
    });
  });
}

// Auto-refresh every 2 seconds to show new opportunities
setInterval(renderDashboard, 2000);

// Initial render
renderDashboard();