module.exports = function errorHandler(err, req, res, next) {
    console.error(err && err.stack ? err.stack : err);
    // If request expects JSON (API), send structured JSON error
    if (req.originalUrl && req.originalUrl.startsWith('/api')) {
        const status = err.statusCode || err.status || 500;
        return res.status(status).json({
            status: 'error',
            message: err.message || 'Internal Server Error',
            details: err.details || null
        });
    }

    // For web pages, render a simple error page or pass error to template
    res.status(err.statusCode || err.status || 500);
    if (res.render) {
        return res.render('index', { jobs: [], page: 1, perPage: 10, total: 0, q: '', l: '', error: err.message || 'Something went wrong' });
    }
    res.send(err.message || 'Internal Server Error');
};