// Sample data - In a real application, this would come from a backend
const topics = [
    {
        id: 1,
        title: 'Calculus',
        description: 'Differential and Integral Calculus',
        icon: 'fas fa-calculator'
    },
    {
        id: 2,
        title: 'Algebra',
        description: 'Linear and Abstract Algebra',
        icon: 'fas fa-superscript'
    },
    {
        id: 3,
        title: 'Geometry',
        description: 'Euclidean and Non-Euclidean Geometry',
        icon: 'fas fa-shapes'
    }
];

const jsNotes = [
    {
        id: 1,
        title: 'Variables and Data Types',
        content: 'Learn about var, let, const, and different data types in JavaScript.',
        difficulty: 'Beginner'
    },
    {
        id: 2,
        title: 'Functions and Scope',
        content: 'Understanding function declarations, expressions, and scope in JavaScript.',
        difficulty: 'Intermediate'
    }
];

// Load topics
function loadTopics() {
    const topicsContainer = document.getElementById('topicsContainer');
    if (!topicsContainer) return; // No container on this page; skip
    topics.forEach(topic => {
        const topicElement = document.createElement('div');
        topicElement.className = 'col-md-4';
        topicElement.innerHTML = `
            <div class="topic-card">
                <i class="${topic.icon} fa-2x mb-3" style="color: var(--primary-color)"></i>
                <h3>${topic.title}</h3>
                <p>${topic.description}</p>
                <button class="btn btn-primary">Learn More</button>
            </div>
        `;
        topicsContainer.appendChild(topicElement);
    });
}

// Load JavaScript notes
function loadJSNotes() {
    const jsNotesContainer = document.getElementById('jsNotesContainer');
    if (!jsNotesContainer) return; // No container on this page; skip
    jsNotes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.className = 'col-md-6 mb-4';
        noteElement.innerHTML = `
            <div class="topic-card">
                <h4>${note.title}</h4>
                <p>${note.content}</p>
                <span class="badge bg-primary">${note.difficulty}</span>
            </div>
        `;
        jsNotesContainer.appendChild(noteElement);
    });
}

// Handle login form submission
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Here you would typically make an API call to authenticate
    console.log('Login attempted with:', email);
    // For demo purposes, show an alert
    alert('Login functionality will be implemented with backend integration');
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // These will no-op on pages without the expected containers
    loadTopics();
    loadJSNotes();
    
    // Initialize MathJax (if needed)
    if (window.MathJax) {
        MathJax.Hub?.Queue(['Typeset', MathJax.Hub]);
    }
});

// Admin check (to be implemented with actual authentication)
let isAdmin = false;

function checkAdminStatus() {
    // This would typically involve checking a JWT token or session
    return isAdmin;
}

function toggleAdminFeatures() {
    const adminElements = document.querySelectorAll('.admin-only');
    adminElements.forEach(element => {
        element.style.display = checkAdminStatus() ? 'block' : 'none';
    });
}

// Add this to handle admin login (to be implemented with proper authentication)
function adminLogin(credentials) {
    // This would typically involve an API call
    isAdmin = true;
    toggleAdminFeatures();
}
