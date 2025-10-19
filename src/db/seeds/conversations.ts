import { db } from '@/db';
import { conversations } from '@/db/schema';

async function main() {
    const sampleConversations = [
        {
            userId: 'user_001',
            title: 'Morning Briefing and Tasks',
            createdAt: new Date('2024-12-19T08:30:00.000Z').toISOString(),
            updatedAt: new Date('2024-12-19T08:45:00.000Z').toISOString(),
        },
        {
            userId: 'user_002',
            title: 'YouTube and Entertainment',
            createdAt: new Date('2024-12-19T14:15:00.000Z').toISOString(),
            updatedAt: new Date('2024-12-19T14:30:00.000Z').toISOString(),
        },
        {
            userId: 'user_003',
            title: 'Weather and News Updates',
            createdAt: new Date('2024-12-20T07:00:00.000Z').toISOString(),
            updatedAt: new Date('2024-12-20T07:10:00.000Z').toISOString(),
        },
    ];

    await db.insert(conversations).values(sampleConversations);
    
    console.log('✅ Conversations seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});