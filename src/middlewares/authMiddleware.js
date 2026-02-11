const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next){
    const header = req.headers.authorization;

    if(!header || !header.startWith("Bearer ")){    //função "startWith" literalmente verifica se algo começa c/ 1 determinada coisa
        return res.status(401).json({ message: "Token não informado." });      //"Bearer" é "portador"
    }

    const Token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(Token, process.env.JWT_SECRET);
        req.user = decoded;
        return next();
    } catch (error) {
        return res.status(401).json({ message: "Token inválido." });
    }

}

module.exports = authMiddleware;

//middleware de "users"