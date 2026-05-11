require('dotenv').config();
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    const whiteLists = ['/', '/register', '/login'];
    if (whiteLists.includes(req.path)) {
        return next();
    }

    if (req?.headers?.authorization?.split(' ')?.[1]) {
        const token = req.headers.authorization.split(' ')[1];
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = {
                email: decoded.email,
                name: decoded.name,
                createdBy: 'Nguyễn Trọng Phúc',
            };
            console.log('>>> check token: ', decoded);
            return next();
        } catch (error) {
            return res.status(401).json({
                message: 'Token bị hết hạn hoặc không hợp lệ',
            });
        }
    }

    return res.status(401).json({
        message: 'Bạn chưa truyền Access Token ở header hoặc token bị hết hạn',
    });
};

module.exports = auth;
