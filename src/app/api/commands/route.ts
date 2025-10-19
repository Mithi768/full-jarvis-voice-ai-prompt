import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { commands } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

const VALID_STATUSES = ['pending', 'completed', 'failed'] as const;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single record fetch
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json(
          { 
            error: 'Valid ID is required',
            code: 'INVALID_ID' 
          },
          { status: 400 }
        );
      }

      const command = await db.select()
        .from(commands)
        .where(eq(commands.id, parseInt(id)))
        .limit(1);

      if (command.length === 0) {
        return NextResponse.json(
          { error: 'Command not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(command[0], { status: 200 });
    }

    // List with pagination and filters
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');

    let query = db.select().from(commands);

    // Build WHERE conditions
    const conditions = [];
    if (userId) {
      conditions.push(eq(commands.userId, userId));
    }
    if (status) {
      conditions.push(eq(commands.status, status));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    const results = await query.limit(limit).offset(offset);

    return NextResponse.json(results, { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, commandText, status, result } = body;

    // Validate required fields
    if (!userId || typeof userId !== 'string' || userId.trim() === '') {
      return NextResponse.json(
        { 
          error: 'userId is required and must be a non-empty string',
          code: 'MISSING_USER_ID' 
        },
        { status: 400 }
      );
    }

    if (!commandText || typeof commandText !== 'string' || commandText.trim() === '') {
      return NextResponse.json(
        { 
          error: 'commandText is required and must be a non-empty string',
          code: 'MISSING_COMMAND_TEXT' 
        },
        { status: 400 }
      );
    }

    if (!status || typeof status !== 'string') {
      return NextResponse.json(
        { 
          error: 'status is required',
          code: 'MISSING_STATUS' 
        },
        { status: 400 }
      );
    }

    if (!VALID_STATUSES.includes(status as any)) {
      return NextResponse.json(
        { 
          error: 'status must be one of: pending, completed, failed',
          code: 'INVALID_STATUS' 
        },
        { status: 400 }
      );
    }

    // Prepare insert data
    const insertData = {
      userId: userId.trim(),
      commandText: commandText.trim(),
      status,
      result: result || null,
      createdAt: new Date().toISOString(),
    };

    const newCommand = await db.insert(commands)
      .values(insertData)
      .returning();

    return NextResponse.json(newCommand[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { 
          error: 'Valid ID is required',
          code: 'INVALID_ID' 
        },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { status, result, commandText } = body;

    // Validate status if provided
    if (status !== undefined && !VALID_STATUSES.includes(status as any)) {
      return NextResponse.json(
        { 
          error: 'status must be one of: pending, completed, failed',
          code: 'INVALID_STATUS' 
        },
        { status: 400 }
      );
    }

    // Validate commandText if provided
    if (commandText !== undefined && (typeof commandText !== 'string' || commandText.trim() === '')) {
      return NextResponse.json(
        { 
          error: 'commandText must be a non-empty string',
          code: 'INVALID_COMMAND_TEXT' 
        },
        { status: 400 }
      );
    }

    // Check if command exists
    const existingCommand = await db.select()
      .from(commands)
      .where(eq(commands.id, parseInt(id)))
      .limit(1);

    if (existingCommand.length === 0) {
      return NextResponse.json(
        { error: 'Command not found' },
        { status: 404 }
      );
    }

    // Prepare update data
    const updates: any = {};
    if (status !== undefined) updates.status = status;
    if (result !== undefined) updates.result = result;
    if (commandText !== undefined) updates.commandText = commandText.trim();

    // Always update timestamp even if no other fields changed
    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { 
          error: 'No valid fields provided for update',
          code: 'NO_UPDATE_FIELDS' 
        },
        { status: 400 }
      );
    }

    const updated = await db.update(commands)
      .set(updates)
      .where(eq(commands.id, parseInt(id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json(
        { error: 'Command not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(updated[0], { status: 200 });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { 
          error: 'Valid ID is required',
          code: 'INVALID_ID' 
        },
        { status: 400 }
      );
    }

    // Check if command exists
    const existingCommand = await db.select()
      .from(commands)
      .where(eq(commands.id, parseInt(id)))
      .limit(1);

    if (existingCommand.length === 0) {
      return NextResponse.json(
        { error: 'Command not found' },
        { status: 404 }
      );
    }

    const deleted = await db.delete(commands)
      .where(eq(commands.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json(
        { error: 'Command not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { 
        message: 'Command deleted successfully',
        data: deleted[0]
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error },
      { status: 500 }
    );
  }
}