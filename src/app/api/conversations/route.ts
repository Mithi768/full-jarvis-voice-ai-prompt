import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { conversations } from '@/db/schema';
import { eq, like, or, desc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single conversation by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({
          error: 'Valid ID is required',
          code: 'INVALID_ID'
        }, { status: 400 });
      }

      const conversation = await db.select()
        .from(conversations)
        .where(eq(conversations.id, parseInt(id)))
        .limit(1);

      if (conversation.length === 0) {
        return NextResponse.json({
          error: 'Conversation not found',
          code: 'NOT_FOUND'
        }, { status: 404 });
      }

      return NextResponse.json(conversation[0], { status: 200 });
    }

    // List conversations with pagination and search
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';

    let query = db.select().from(conversations);

    // Apply search filter
    if (search) {
      query = query.where(
        like(conversations.title, `%${search}%`)
      );
    }

    // Apply sorting
    const sortColumn = sort === 'title' ? conversations.title : conversations.createdAt;
    query = order === 'asc' 
      ? query.orderBy(sortColumn)
      : query.orderBy(desc(sortColumn));

    // Apply pagination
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
    const { userId, title } = body;

    // Validate required fields
    if (!userId || typeof userId !== 'string' || userId.trim() === '') {
      return NextResponse.json({
        error: 'userId is required and must be a non-empty string',
        code: 'MISSING_USER_ID'
      }, { status: 400 });
    }

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return NextResponse.json({
        error: 'title is required and must be a non-empty string',
        code: 'MISSING_TITLE'
      }, { status: 400 });
    }

    // Sanitize inputs
    const sanitizedUserId = userId.trim();
    const sanitizedTitle = title.trim();

    // Create new conversation
    const timestamp = new Date().toISOString();
    const newConversation = await db.insert(conversations)
      .values({
        userId: sanitizedUserId,
        title: sanitizedTitle,
        createdAt: timestamp,
        updatedAt: timestamp
      })
      .returning();

    return NextResponse.json(newConversation[0], { status: 201 });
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

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        error: 'Valid ID is required',
        code: 'INVALID_ID'
      }, { status: 400 });
    }

    // Check if conversation exists
    const existing = await db.select()
      .from(conversations)
      .where(eq(conversations.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({
        error: 'Conversation not found',
        code: 'NOT_FOUND'
      }, { status: 404 });
    }

    const body = await request.json();
    const { userId, title } = body;

    // Build update object with only provided fields
    const updates: Record<string, any> = {
      updatedAt: new Date().toISOString()
    };

    // Validate and add userId if provided
    if (userId !== undefined) {
      if (typeof userId !== 'string' || userId.trim() === '') {
        return NextResponse.json({
          error: 'userId must be a non-empty string',
          code: 'INVALID_USER_ID'
        }, { status: 400 });
      }
      updates.userId = userId.trim();
    }

    // Validate and add title if provided
    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        return NextResponse.json({
          error: 'title must be a non-empty string',
          code: 'INVALID_TITLE'
        }, { status: 400 });
      }
      updates.title = title.trim();
    }

    // Update conversation
    const updated = await db.update(conversations)
      .set(updates)
      .where(eq(conversations.id, parseInt(id)))
      .returning();

    return NextResponse.json(updated[0], { status: 200 });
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

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        error: 'Valid ID is required',
        code: 'INVALID_ID'
      }, { status: 400 });
    }

    // Check if conversation exists
    const existing = await db.select()
      .from(conversations)
      .where(eq(conversations.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({
        error: 'Conversation not found',
        code: 'NOT_FOUND'
      }, { status: 404 });
    }

    // Delete conversation
    const deleted = await db.delete(conversations)
      .where(eq(conversations.id, parseInt(id)))
      .returning();

    return NextResponse.json({
      message: 'Conversation deleted successfully',
      conversation: deleted[0]
    }, { status: 200 });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}