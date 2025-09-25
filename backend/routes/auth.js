const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const router = express.Router();

// ... (sua rota GET /api/auth/google continua a mesma) ...
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));


// @desc    Callback do Google
// @route   GET /api/auth/google/callback
router.get(
    '/google/callback',
    passport.authenticate('google', { failureRedirect: '/', session: false }),
    (req, res) => {
        const payload = {
            id: req.user.id,
            name: req.user.displayName // O nome que vem do Google!
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '1h',
        });

        res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
    }
);

module.exports = router;