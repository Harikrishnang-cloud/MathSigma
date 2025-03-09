const express = require('express');
const router = express.Router();
const path = require('path');

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.isAdmin) {
        next();
    } else {
        res.redirect('/admin/login');
    }
};

// Admin login routes
router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    // In production, use proper authentication
    if (username === 'admin@gmail.com' && password === 'admin@123') {
        req.session.user = { isAdmin: true };
        res.redirect('/admin/dashboard');
    } else {
        res.render('login', { error: 'Invalid credentials' });
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/admin/login');
});

// Protected routes
router.use(isAdmin);

// Dashboard
router.get('/dashboard', (req, res) => {
    res.render('dashboard', {
        topics: [], // Replace with actual data
        equations: [], // Replace with actual data
        recentActivity: [] // Replace with actual data
    });
});

// Topics CRUD
router.get('/topics', (req, res) => {
    res.render('topics', { topics: [] }); // Replace with actual data
});

router.post('/topics', (req, res) => {
    const { title, description, icon } = req.body;
    // Add topic to database
    res.redirect('/admin/topics');
});

router.put('/topics/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, icon } = req.body;
    // Update topic in database
    res.json({ success: true });
});

router.delete('/topics/:id', (req, res) => {
    const { id } = req.params;
    // Delete topic from database
    res.json({ success: true });
});

// Equations CRUD
router.get('/equations', (req, res) => {
    res.render('equations', { equations: [] }); // Replace with actual data
});

router.post('/equations', (req, res) => {
    const { title, equation, description, topic } = req.body;
    // Add equation to database
    res.redirect('/admin/equations');
});

router.put('/equations/:id', (req, res) => {
    const { id } = req.params;
    const { title, equation, description, topic } = req.body;
    // Update equation in database
    res.json({ success: true });
});

router.delete('/equations/:id', (req, res) => {
    const { id } = req.params;
    // Delete equation from database
    res.json({ success: true });
});

// js-notes route
router.get('/js-notes', (req, res) => {
    res.render('js-notes');
});

module.exports = router;
