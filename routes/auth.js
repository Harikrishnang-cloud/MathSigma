const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const path = require('path');

// Mock user database (replace with real database later)
const users = [];

router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    
    if (user && await bcrypt.compare(password, user.password)) {
        req.session.user = { id: user.id, email: user.email, isAdmin: user.isAdmin };
        res.redirect('/');
    } else {
        res.render('login', { error: 'Invalid credentials' });
    }
});

router.get('/register', (req, res) => {
    res.render('register');
});

router.post('/register', async (req, res) => {
    const { email, password } = req.body;
    
    if (users.find(u => u.email === email)) {
        return res.render('register', { error: 'Email already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
        id: users.length + 1,
        email,
        password: hashedPassword,
        isAdmin: false
    };
    
    users.push(user);
    res.redirect('/auth/login');
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

module.exports = router;
