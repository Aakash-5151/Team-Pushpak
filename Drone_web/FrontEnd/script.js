document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navToggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
      mobileNav.setAttribute('aria-hidden', isExpanded);
    });
    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('open');
        mobileNav.classList.remove('open');
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // You need to add this 'animate' class to your CSS
        // Example:
        // .team-member { opacity: 0; transform: translateY(20px); transition: all 0.6s ease; }
        // .team-member.animate { opacity: 1; transform: translateY(0); }
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Observe all sections and elements
  document.querySelectorAll('section, footer, .team-member, .achievement-card, .gallery-item').forEach(el => {
    if (el) observer.observe(el);
  });

  // --- Data Fetching from Backend ---

  // Fetch projects
  fetch('http://localhost:3000/api/projects')
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(projects => {
      const projectContainer = document.getElementById('project-cards');
      if (!projectContainer) return; // Exit if element doesn't exist
      
      if (projects.length === 0) {
        projectContainer.innerHTML = '<p>No projects to display yet.</p>';
        return;
      }
      
      projectContainer.innerHTML = ''; // Clear any existing content
      projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card'; // Use the class from your CSS
        card.innerHTML = `
          <img src="https://source.unsplash.com/random/300x200/?drone,project" loading="lazy" alt="${project.name || 'Project Image'}">
          <h3>${project.name}</h3>
          <p><strong>Purpose:</strong> ${project.purpose}</p>
          <p><strong>Tech:</strong> ${project.technology}</p>
          <p><strong>Challenges:</strong> ${project.challenges || 'N/A'}</p>
          <p><strong>Outcome:</strong> ${project.outcome}</p>
          <p><strong>Members:</strong> ${project.members}</p>
        `;
        projectContainer.appendChild(card);
        observer.observe(card); // Make new cards animate in
      });
    })
    .catch(error => {
        console.error('Error fetching projects:', error);
        const projectContainer = document.getElementById('project-cards');
        if (projectContainer) {
          projectContainer.innerHTML = '<p style="color: red;">Error loading projects. Is the server running?</p>';
        }
    });

  // Fetch blog posts
  fetch('http://localhost:3000/api/blog')
    .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
    })
    .then(posts => {
      const blogContainer = document.getElementById('blog-posts');
      if (!blogContainer) return; // Exit if element doesn't exist
      
      if (posts.length === 0) {
        blogContainer.innerHTML = '<p>No blog posts to display yet.</p>';
        return;
      }

      blogContainer.innerHTML = ''; // Clear any existing content
      posts.forEach(post => {
        const postDiv = document.createElement('div');
        postDiv.className = 'blog-post'; // Use the class from your CSS
        postDiv.innerHTML = `
          <h3>${post.title}</h3>
          <p>${post.content}</p>
          <p><small>Posted on ${new Date(post.created_at).toLocaleDateString()}</small></p>
        `;
        blogContainer.appendChild(postDiv);
        observer.observe(postDiv); // Make new posts animate in
      });
    })
    .catch(error => {
      console.error('Error fetching blog posts:', error);
      const blogContainer = document.getElementById('blog-posts');
      if (blogContainer) {
        blogContainer.innerHTML = '<p style="color: red;">Error loading blog posts. Is the server running?</p>';
      }
    });

  // Handle contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      const formMessage = document.getElementById('form-message');

      formMessage.textContent = 'Sending...';
      formMessage.style.color = '#eaf8ff'; // Use your site's text color

      fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      })
        .then(response => response.json())
        .then(data => {
          if (data.message) {
            formMessage.textContent = data.message;
            formMessage.style.color = 'green';
            contactForm.reset();
          } else {
            formMessage.textContent = data.error || 'An unknown error occurred.';
            formMessage.style.color = 'red';
          }
        })
        .catch(error => {
          console.error('Error submitting form:', error);
          formMessage.textContent = 'Error submitting form. Is the server running?';
          formMessage.style.color = 'red';
        });
    });
  }
});