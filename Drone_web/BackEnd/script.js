// script.js
document.addEventListener('DOMContentLoaded', () => {
    fetch('http://localhost:3000/regulations')
      .then(response => response.json())
      .then(data => {
        const list = document.getElementById('regs-list');
        data.forEach(reg => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${reg.title}</strong>: ${reg.description}`;
          list.appendChild(li);
        });
      })
      .catch(error => {
        console.error('Error fetching regulations:', error);
        document.getElementById('regs-list').innerHTML = '<li>Error loading data. Check the backend.</li>';
      });
  });