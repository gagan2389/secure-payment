import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const retryCount = body.retryCount || 0;
    const intendedStatus = body.intendedStatus || 'SUCCESS';
    
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (intendedStatus === 'FAILED') {
      return NextResponse.json({ status: 'FAILED', message: 'Insufficient funds or card declined' }, { status: 402 });
    } else {
      return NextResponse.json(
        { status: 'SUCCESS', message: 'Payment processed successfully', transactionId: body.transactionId },
        { status: 200 }
      );
    }
  } catch {
    return NextResponse.json(
      { status: 'FAILED', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
