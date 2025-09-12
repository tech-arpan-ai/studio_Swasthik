import { NextResponse } from 'next/server';
import { mockPatientStore } from '@/lib/mock-patient-data';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
  const id = params.id;
  try {
    const workerFromMock = mockPatientStore.get(id);

    if (!workerFromMock) {
      return NextResponse.json({ message: 'Worker not found' }, { status: 404 });
    }

    return NextResponse.json(workerFromMock, { status: 200 });
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`API route error (get worker ${id}):`, errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
