const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const jobs = [{
        title: 'Senior Backend Engineer',
        company: 'Acme Corp',
        location: 'New York, NY',
        description: 'Build and maintain backend services. Node.js, PostgreSQL, distributed systems.'
    },
    {
        title: 'Frontend Engineer (React)',
        company: 'DesignHub',
        location: 'Remote',
        description: 'Work on modern React apps, TypeScript, accessibility and performance.'
    },
    {
        title: 'DevOps Engineer',
        company: 'CloudWave',
        location: 'San Francisco, CA',
        description: 'Manage CI/CD, Kubernetes clusters, observability and cost optimization.'
    },
    {
        title: 'Product Manager',
        company: 'ByteWorks',
        location: 'Austin, TX',
        description: 'Drive product strategy for our core platform. Strong communication skills required.'
    },
    {
        title: 'Data Scientist',
        company: 'Insightful',
        location: 'Boston, MA',
        description: 'Build ML models and analytics pipelines to improve retention.'
    }
];

async function main() {
    for (const j of jobs) {
        const exists = await prisma.job.findFirst({ where: { title: j.title, company: j.company } });
        if (!exists) await prisma.job.create({ data: j });
    }
    console.log('Seeded jobs');
}

main()
    .catch(e => { console.error(e);
        process.exit(1); })
    .finally(() => prisma.$disconnect());