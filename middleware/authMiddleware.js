const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // Header se token nikalna
    const token = req.header('x-auth-token');

    if (!token) {
        return res.status(401).json({ msg: 'Token nahi hai, Access denied! ❌' });
    }

    try {
        const decoded = jwt.verify(token, 'secretkey123');
        req.user = decoded; // Isme user ki ID aur OrgId aa jayegi
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token valid nahi hai! ❌' });
    }
};