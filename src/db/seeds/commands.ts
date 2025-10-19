import { db } from '@/db';
import { commands } from '@/db/schema';

async function main() {
    const baseDate = new Date();
    
    const sampleCommands = [
        {
            userId: 'user_001',
            commandText: 'open YouTube',
            status: 'completed',
            result: 'Successfully launched YouTube application',
            createdAt: new Date(baseDate.getTime() - 3 * 60 * 60 * 1000).toISOString(),
        },
        {
            userId: 'user_001',
            commandText: 'get weather forecast',
            status: 'completed',
            result: 'Retrieved weather data: 72°F, Sunny',
            createdAt: new Date(baseDate.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        },
        {
            userId: 'user_002',
            commandText: 'summarize news',
            status: 'completed',
            result: 'Summarized 5 top news articles',
            createdAt: new Date(baseDate.getTime() - 5 * 60 * 60 * 1000).toISOString(),
        },
        {
            userId: 'user_002',
            commandText: 'set reminder for 3pm',
            status: 'pending',
            result: null,
            createdAt: new Date(baseDate.getTime() - 30 * 60 * 1000).toISOString(),
        },
        {
            userId: 'user_003',
            commandText: 'play jazz music',
            status: 'completed',
            result: 'Started Spotify jazz playlist',
            createdAt: new Date(baseDate.getTime() - 4 * 60 * 60 * 1000).toISOString(),
        },
        {
            userId: 'user_003',
            commandText: 'book restaurant reservation',
            status: 'failed',
            result: 'Error: Unable to connect to reservation system',
            createdAt: new Date(baseDate.getTime() - 1 * 60 * 60 * 1000).toISOString(),
        },
    ];

    await db.insert(commands).values(sampleCommands);
    
    console.log('✅ Commands seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});