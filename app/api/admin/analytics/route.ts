import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getAnalytics } from '@/lib/db';

// GET /api/admin/analytics - Get analytics data (Admin only)
export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);

    const analytics = await getAnalytics();

    return NextResponse.json({ analytics }, { status: 200 });
  } catch (error: any) {
    console.error('Get analytics error:', error);
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    if (error.message.includes('Forbidden')) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
