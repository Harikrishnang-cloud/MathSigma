const express = require('express');
const router = express.Router();
const path = require('path');

router.get('/', (req, res) => {
    res.render('index', {
        topics: [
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
            },
            {
                id: 4,
                title: 'Statistics',
                description: 'Descriptive and Inferential Statistics',
                icon: 'fas fa-chart-line'
            },
            {
                id: 5,
                title: 'Probability',
                description: 'Probability theory and statistics',
                icon: 'fas fa-random'
            },
            {
                id: 6,
                title: 'Linear Algebra',
                description: 'Linear algebra basics',
                icon: 'fas fa-math'
            },
            {
                id: 7,
                title: 'Differential Equations',
                description: 'Introduction to differential equations',
                icon: 'fas fa-drafting-compass'
            },
            {
                id: 8,
                title: 'Numerical Analysis',
                description: 'Numerical methods for solving equations and systems',
                icon: 'fas fa-calculator'
            },
            {
                id: 9,
                title: 'Computer Programming',
                description: 'Introduction to programming concepts',
                icon: 'fas fa-code'
            },
            {
                id: 10,
                title: 'Data Structures',
                description: 'Introduction to data structures and algorithms',
                icon: 'fas fa-drafting-compass'
            },
            {
                id: 11,
                title: 'Operating Systems',
                description: 'Introduction to operating systems',
                icon: 'fas fa-hdd'
            },
            {
                id: 12,
                title: 'Computer Architecture',
                description: 'Introduction to computer architecture',
                icon: 'fas fa-microchip'
            },
            {
                id: 13,
                title: 'Artificial Intelligence',
                description: 'Introduction to artificial intelligence',
                icon: 'fas fa-robot'
            },
            {
                id: 14,
                title: 'Machine Learning',
                description: 'Introduction to machine learning',
                icon: 'fas fa-robot'
            },
            {
                id: 15,
                title: 'Deep Learning',
                description: 'Introduction to deep learning',
                icon: 'fas fa-robot'
            },
            {
                id: 16,
                title: 'Natural Language Processing',
                description: 'Introduction to natural language processing',
                icon: 'fas fa-robot'
            },
            {
                id: 17,
                title: 'Reinforcement Learning',
                description: 'Introduction to reinforcement learning',
                icon: 'fas fa-robot'
            },
            {
                id: 18,
                title: 'Game Development',
                description: 'Introduction to game development',
                icon: 'fas fa-robot'
            },
            {
                id: 19,
                title: 'Virtual Reality',
                description: 'Introduction to virtual reality',
                icon: 'fas fa-robot'
            },
            {
                id: 20,
                title: 'Augmented Reality',
                description: 'Introduction to augmented reality',
                icon: 'fas fa-robot'
            }
        ],
        jsNotes: [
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
            },
            {
                id: 3,
                title: 'Objects and Arrays',
                content: 'Working with objects and arrays in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 4,
                title: 'Control Flow',
                content: 'Implementing conditional statements and loops in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 5,
                title: 'Function Expressions and Arrow Functions',
                content: 'Understanding function expressions and arrow functions in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 6,
                title: 'Promises and Async/Await',
                content: 'Working with promises and async/await in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 7,
                title: 'Classes and Objects',
                content: 'Implementing classes and object-oriented programming in JavaScript.',
                difficulty: 'Advanced'
            },
            {
                id: 8,
                title: 'Error Handling and Debugging',
                content: 'Handling errors, debugging, and exception handling in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 9,
                title: 'Regular Expressions',
                content: 'Working with regular expressions in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 10,
                title: 'Type Conversions and Coercion',
                content: 'Converting between different data types and types in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 11,
                title: 'DOM Manipulation',
                content: 'Working with the Document Object Model (DOM) in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 12,
                title: 'Event Handling',
                content: 'Implementing event listeners and handling user interactions in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 13,
                title: 'Arrays and Iteration',
                content: 'Working with arrays and iterating over them in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 14,
                title: 'Objects and Prototypes',
                content: 'Understanding objects and their prototypes in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 15,
                title: 'Asynchronous Programming',
                content: 'Implementing asynchronous programming in JavaScript.',
                difficulty: 'Intermediate'
            },
            {
                id: 16,
                title: 'Modules and Packages',
                content: 'Working with modules and packages in JavaScript.',
                difficulty: 'Advanced'
            },
            {
                id: 17,
                title: 'Web Storage API',
                content: 'Storing data in the browser using the Web Storage API.',
                difficulty: 'Advanced'
            },
            {
                id: 18,
                title: 'Web Workers',
                content: 'Running long-running tasks in the background using Web Workers.',
                difficulty: 'Advanced'
            },
            {
                id: 19,
                title: 'Web Sockets',
                content: 'Implementing real-time communication using Web Sockets.',
                difficulty: 'Advanced'
            }
            
        ],
        user: req.session.user
    });
});

module.exports = router;
