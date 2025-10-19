import { db } from '@/db';
import { userPreferences } from '@/db/schema';

async function main() {
    const samplePreferences = [
        {
            userId: 'user_001',
            voiceModel: 'en-US-Neural2-J',
            language: 'en-US',
            wakeWord: 'Hey JARVIS',
            autoResponse: true,
            createdAt: new Date('2024-01-15T10:30:00Z').toISOString(),
            updatedAt: new Date('2024-01-15T10:30:00Z').toISOString(),
        },
        {
            userId: 'user_002',
            voiceModel: 'en-GB-Neural2-B',
            language: 'en-GB',
            wakeWord: 'JARVIS',
            autoResponse: false,
            createdAt: new Date('2024-01-20T14:45:00Z').toISOString(),
            updatedAt: new Date('2024-01-20T14:45:00Z').toISOString(),
        },
        {
            userId: 'user_003',
            voiceModel: 'en-US-Neural2-D',
            language: 'en-US',
            wakeWord: 'Computer',
            autoResponse: true,
            createdAt: new Date('2024-02-01T09:15:00Z').toISOString(),
            updatedAt: new Date('2024-02-01T09:15:00Z').toISOString(),
        },
    ];

    await db.insert(userPreferences).values(samplePreferences);
    
    console.log('✅ User preferences seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});