import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { messages, conversations } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const conversationId = searchParams.get('conversationId');

    // Single message by ID
    if (id) {
      const messageId = parseInt(id);
      
      if (isNaN(messageId)) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const message = await db.select()
        .from(messages)
        .where(eq(messages.id, messageId))
        .limit(1);

      if (message.length === 0) {
        return NextResponse.json({ 
          error: 'Message not found',
          code: 'MESSAGE_NOT_FOUND' 
        }, { status: 404 });
      }

      return NextResponse.json(message[0], { status: 200 });
    }

    // List messages with pagination and optional conversationId filter
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    let query = db.select().from(messages);

    if (conversationId) {
      const convId = parseInt(conversationId);
      
      if (isNaN(convId)) {
        return NextResponse.json({ 
          error: "Valid conversationId is required",
          code: "INVALID_CONVERSATION_ID" 
        }, { status: 400 });
      }

      query = query.where(eq(messages.conversationId, convId));
    }

    const results = await query.limit(limit).offset(offset);

    return NextResponse.json(results, { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { conversationId, role, content, audioUrl } = body;

    // Validate conversationId
    if (!conversationId || isNaN(parseInt(conversationId))) {
      return NextResponse.json({ 
        error: "Valid conversationId is required",
        code: "INVALID_CONVERSATION_ID" 
      }, { status: 400 });
    }

    // Validate role
    if (!role || (role !== 'user' && role !== 'assistant')) {
      return NextResponse.json({ 
        error: "Role must be either 'user' or 'assistant'",
        code: "INVALID_ROLE" 
      }, { status: 400 });
    }

    // Validate content
    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      return NextResponse.json({ 
        error: "Content is required and must be a non-empty string",
        code: "INVALID_CONTENT" 
      }, { status: 400 });
    }

    // Validate conversation exists
    const conversation = await db.select()
      .from(conversations)
      .where(eq(conversations.id, parseInt(conversationId)))
      .limit(1);

    if (conversation.length === 0) {
      return NextResponse.json({ 
        error: "Conversation not found",
        code: "CONVERSATION_NOT_FOUND" 
      }, { status: 404 });
    }

    // Insert new message
    const newMessage = await db.insert(messages)
      .values({
        conversationId: parseInt(conversationId),
        role: role.trim(),
        content: content.trim(),
        audioUrl: audioUrl ? audioUrl.trim() : null,
        createdAt: new Date().toISOString()
      })
      .returning();

    return NextResponse.json(newMessage[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const messageId = parseInt(id);

    // Check if message exists
    const existingMessage = await db.select()
      .from(messages)
      .where(eq(messages.id, messageId))
      .limit(1);

    if (existingMessage.length === 0) {
      return NextResponse.json({ 
        error: 'Message not found',
        code: 'MESSAGE_NOT_FOUND' 
      }, { status: 404 });
    }

    const body = await request.json();
    const { role, content, audioUrl } = body;

    // Validate role if provided
    if (role !== undefined && role !== 'user' && role !== 'assistant') {
      return NextResponse.json({ 
        error: "Role must be either 'user' or 'assistant'",
        code: "INVALID_ROLE" 
      }, { status: 400 });
    }

    // Validate content if provided
    if (content !== undefined && (typeof content !== 'string' || content.trim().length === 0)) {
      return NextResponse.json({ 
        error: "Content must be a non-empty string",
        code: "INVALID_CONTENT" 
      }, { status: 400 });
    }

    // Build update object
    const updates: any = {};
    
    if (role !== undefined) {
      updates.role = role.trim();
    }
    
    if (content !== undefined) {
      updates.content = content.trim();
    }
    
    if (audioUrl !== undefined) {
      updates.audioUrl = audioUrl ? audioUrl.trim() : null;
    }

    // Update message
    const updatedMessage = await db.update(messages)
      .set(updates)
      .where(eq(messages.id, messageId))
      .returning();

    return NextResponse.json(updatedMessage[0], { status: 200 });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const messageId = parseInt(id);

    // Check if message exists
    const existingMessage = await db.select()
      .from(messages)
      .where(eq(messages.id, messageId))
      .limit(1);

    if (existingMessage.length === 0) {
      return NextResponse.json({ 
        error: 'Message not found',
        code: 'MESSAGE_NOT_FOUND' 
      }, { status: 404 });
    }

    // Delete message
    const deletedMessage = await db.delete(messages)
      .where(eq(messages.id, messageId))
      .returning();

    return NextResponse.json({
      message: 'Message deleted successfully',
      data: deletedMessage[0]
    }, { status: 200 });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}