const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.listJobs = async(req, res) => {
    try {
        const { q } = req.query;
        const where = q ? { OR: [{ title: { contains: q } }, { company: { contains: q } }] } : {};
        const jobs = await prisma.job.findMany({ where });
        return res.json({ status: 'success', total: jobs.length, data: jobs });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ status: 'error', message: 'Unable to fetch jobs', details: err.message });
    }
};

exports.jobDetail = async(req, res) => {
    try {
        const job = await prisma.job.findUnique({ where: { id: Number(req.params.id) } });
        if (!job) return res.status(404).json({ status: 'error', message: 'Job not found' });
        return res.json({ status: 'success', data: job });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ status: 'error', message: 'Unable to fetch job', details: err.message });
    }
};