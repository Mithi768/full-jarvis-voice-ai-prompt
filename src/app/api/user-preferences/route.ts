import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { userPreferences } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const userIdFilter = searchParams.get('userId');

    // Single record fetch by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json(
          { error: 'Valid ID is required', code: 'INVALID_ID' },
          { status: 400 }
        );
      }

      const preference = await db
        .select()
        .from(userPreferences)
        .where(eq(userPreferences.id, parseInt(id)))
        .limit(1);

      if (preference.length === 0) {
        return NextResponse.json(
          { error: 'User preference not found', code: 'NOT_FOUND' },
          { status: 404 }
        );
      }

      return NextResponse.json(preference[0], { status: 200 });
    }

    // List with pagination and optional userId filter
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    let query = db.select().from(userPreferences);

    if (userIdFilter) {
      query = query.where(eq(userPreferences.userId, userIdFilter));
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
    const { userId, voiceModel, language, wakeWord, autoResponse } = body;

    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required', code: 'MISSING_USER_ID' },
        { status: 400 }
      );
    }

    if (!voiceModel) {
      return NextResponse.json(
        { error: 'voiceModel is required', code: 'MISSING_VOICE_MODEL' },
        { status: 400 }
      );
    }

    if (!language) {
      return NextResponse.json(
        { error: 'language is required', code: 'MISSING_LANGUAGE' },
        { status: 400 }
      );
    }

    if (!wakeWord) {
      return NextResponse.json(
        { error: 'wakeWord is required', code: 'MISSING_WAKE_WORD' },
        { status: 400 }
      );
    }

    if (typeof autoResponse !== 'boolean') {
      return NextResponse.json(
        { error: 'autoResponse must be a boolean', code: 'INVALID_AUTO_RESPONSE' },
        { status: 400 }
      );
    }

    // Check if userId already exists
    const existing = await db
      .select()
      .from(userPreferences)
      .where(eq(userPreferences.userId, userId.trim()))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: 'User preference already exists for this userId', code: 'DUPLICATE_USER_ID' },
        { status: 409 }
      );
    }

    // Sanitize inputs
    const sanitizedUserId = userId.trim();
    const sanitizedVoiceModel = voiceModel.trim();
    const sanitizedLanguage = language.trim();
    const sanitizedWakeWord = wakeWord.trim();

    const now = new Date().toISOString();

    const newPreference = await db
      .insert(userPreferences)
      .values({
        userId: sanitizedUserId,
        voiceModel: sanitizedVoiceModel,
        language: sanitizedLanguage,
        wakeWord: sanitizedWakeWord,
        autoResponse,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    return NextResponse.json(newPreference[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    
    // Handle unique constraint violation
    if (error && typeof error === 'object' && 'message' in error) {
      const errorMessage = String(error.message);
      if (errorMessage.includes('UNIQUE constraint failed')) {
        return NextResponse.json(
          { error: 'User preference already exists for this userId', code: 'DUPLICATE_USER_ID' },
          { status: 409 }
        );
      }
    }
    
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

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { voiceModel, language, wakeWord, autoResponse } = body;

    // Validate autoResponse if provided
    if (autoResponse !== undefined && typeof autoResponse !== 'boolean') {
      return NextResponse.json(
        { error: 'autoResponse must be a boolean', code: 'INVALID_AUTO_RESPONSE' },
        { status: 400 }
      );
    }

    // Check if record exists
    const existing = await db
      .select()
      .from(userPreferences)
      .where(eq(userPreferences.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json(
        { error: 'User preference not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    // Build update object with only provided fields
    const updates: Record<string, any> = {
      updatedAt: new Date().toISOString(),
    };

    if (voiceModel !== undefined) {
      updates.voiceModel = voiceModel.trim();
    }

    if (language !== undefined) {
      updates.language = language.trim();
    }

    if (wakeWord !== undefined) {
      updates.wakeWord = wakeWord.trim();
    }

    if (autoResponse !== undefined) {
      updates.autoResponse = autoResponse;
    }

    const updated = await db
      .update(userPreferences)
      .set(updates)
      .where(eq(userPreferences.id, parseInt(id)))
      .returning();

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

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    // Check if record exists before deleting
    const existing = await db
      .select()
      .from(userPreferences)
      .where(eq(userPreferences.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json(
        { error: 'User preference not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const deleted = await db
      .delete(userPreferences)
      .where(eq(userPreferences.id, parseInt(id)))
      .returning();

    return NextResponse.json(
      {
        message: 'User preference deleted successfully',
        deleted: deleted[0],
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