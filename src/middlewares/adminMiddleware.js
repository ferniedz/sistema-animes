function adminMiddleware(req, res, next) {      //"next" é o acesso à rota
    if(req.user?.role !== "admin") {
        return res.status(403).json({ message: "Acesso negado." });
    }

    return next();
}

module.exports = adminMiddleware;