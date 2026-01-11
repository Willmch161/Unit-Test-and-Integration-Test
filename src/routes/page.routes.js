const router = require("express").Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

router.get("/", async(req, res) => {
    try {
        if (!prisma || !prisma.job || typeof prisma.job.findMany !== 'function') {
            console.error('Prisma client or `job` model not available', Object.keys(prisma || {}));
            return res.render("index", { jobs: [] });
        }

        const q = req.query.q || '';
        const l = req.query.l || '';
        const page = Math.max(1, Number(req.query.page) || 1);
        const perPage = 10;

        const where = {};
        if (q) {
            where.OR = [
                { title: { contains: q, mode: 'insensitive' } },
                { company: { contains: q, mode: 'insensitive' } },
                { description: { contains: q, mode: 'insensitive' } }
            ];
        }
        if (l) {
            where.location = { contains: l, mode: 'insensitive' };
        }

        const [jobs, total] = await Promise.all([
            prisma.job.findMany({ where, skip: (page - 1) * perPage, take: perPage, orderBy: { id: 'desc' } }),
            prisma.job.count({ where })
        ]);

        res.render("index", { jobs, page, perPage, total, q, l, error: null });
    } catch (err) {
        console.error('Error fetching jobs', err);
        res.status(500).render('index', { jobs: [], page: 1, perPage: 10, total: 0, q: '', l: '', error: err.message || 'Database error' });
    }
});

router.get("/job/:id", async(req, res) => {
    const job = await prisma.job.findUnique({
        where: { id: Number(req.params.id) }
    });
    res.render("job-detail", { job });
});

router.get("/login", (req, res) => res.render("login"));
router.get("/register", (req, res) => res.render("register"));

module.exports = router;