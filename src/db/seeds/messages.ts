import { db } from '@/db';
import { messages } from '@/db/schema';

async function main() {
    const sampleMessages = [
        // Conversation 1: Morning Briefing
        {
            conversationId: 1,
            role: 'user',
            content: 'Good morning JARVIS',
            audioUrl: '/audio/msg_001.mp3',
            createdAt: new Date('2024-01-15T08:30:00').toISOString(),
        },
        {
            conversationId: 1,
            role: 'assistant',
            content: 'Good morning, sir. The weather today is 72 degrees and sunny. You have 3 meetings scheduled.',
            audioUrl: '/audio/msg_002.mp3',
            createdAt: new Date('2024-01-15T08:30:02').toISOString(),
        },
        {
            conversationId: 1,
            role: 'user',
            content: "What's on my calendar?",
            audioUrl: '/audio/msg_003.mp3',
            createdAt: new Date('2024-01-15T08:30:15').toISOString(),
        },
        {
            conversationId: 1,
            role: 'assistant',
            content: 'You have a team standup at 9 AM, client presentation at 2 PM, and dinner reservation at 7 PM.',
            audioUrl: '/audio/msg_004.mp3',
            createdAt: new Date('2024-01-15T08:30:17').toISOString(),
        },
        {
            conversationId: 1,
            role: 'user',
            content: 'Set a reminder for the client presentation',
            audioUrl: null,
            createdAt: new Date('2024-01-15T08:30:45').toISOString(),
        },
        {
            conversationId: 1,
            role: 'assistant',
            content: 'Reminder set for 1:45 PM, 15 minutes before your client presentation. I will notify you in advance, sir.',
            audioUrl: '/audio/msg_005.mp3',
            createdAt: new Date('2024-01-15T08:30:47').toISOString(),
        },

        // Conversation 2: YouTube/Entertainment
        {
            conversationId: 2,
            role: 'user',
            content: 'Open YouTube',
            audioUrl: '/audio/msg_006.mp3',
            createdAt: new Date('2024-01-15T14:20:00').toISOString(),
        },
        {
            conversationId: 2,
            role: 'assistant',
            content: 'Opening YouTube now. Would you like me to recommend videos based on your interests?',
            audioUrl: '/audio/msg_007.mp3',
            createdAt: new Date('2024-01-15T14:20:02').toISOString(),
        },
        {
            conversationId: 2,
            role: 'user',
            content: 'Play some jazz music',
            audioUrl: '/audio/msg_008.mp3',
            createdAt: new Date('2024-01-15T14:20:20').toISOString(),
        },
        {
            conversationId: 2,
            role: 'assistant',
            content: 'Playing smooth jazz playlist. Enjoy your music, sir.',
            audioUrl: '/audio/msg_009.mp3',
            createdAt: new Date('2024-01-15T14:20:22').toISOString(),
        },
        {
            conversationId: 2,
            role: 'user',
            content: 'Increase volume to 70 percent',
            audioUrl: null,
            createdAt: new Date('2024-01-15T14:25:10').toISOString(),
        },
        {
            conversationId: 2,
            role: 'assistant',
            content: 'Volume adjusted to 70 percent. Is this level comfortable for you, sir?',
            audioUrl: '/audio/msg_010.mp3',
            createdAt: new Date('2024-01-15T14:25:11').toISOString(),
        },

        // Conversation 3: Weather/News
        {
            conversationId: 3,
            role: 'user',
            content: "What's the weather like?",
            audioUrl: '/audio/msg_011.mp3',
            createdAt: new Date('2024-01-15T18:45:00').toISOString(),
        },
        {
            conversationId: 3,
            role: 'assistant',
            content: 'Current temperature is 68 degrees with light clouds. High of 75 expected today.',
            audioUrl: '/audio/msg_012.mp3',
            createdAt: new Date('2024-01-15T18:45:02').toISOString(),
        },
        {
            conversationId: 3,
            role: 'user',
            content: "Summarize today's news",
            audioUrl: '/audio/msg_013.mp3',
            createdAt: new Date('2024-01-15T18:45:30').toISOString(),
        },
        {
            conversationId: 3,
            role: 'assistant',
            content: "Here are today's top headlines: Tech stocks rally 2%, new climate agreement signed, local team wins championship.",
            audioUrl: '/audio/msg_014.mp3',
            createdAt: new Date('2024-01-15T18:45:33').toISOString(),
        },
        {
            conversationId: 3,
            role: 'user',
            content: 'Tell me more about the climate agreement',
            audioUrl: null,
            createdAt: new Date('2024-01-15T18:46:00').toISOString(),
        },
        {
            conversationId: 3,
            role: 'assistant',
            content: 'The climate agreement involves 15 nations committing to reduce carbon emissions by 40% over the next decade. Major investments in renewable energy infrastructure are planned, sir.',
            audioUrl: '/audio/msg_015.mp3',
            createdAt: new Date('2024-01-15T18:46:03').toISOString(),
        },
    ];

    await db.insert(messages).values(sampleMessages);
    
    console.log('✅ Messages seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});