import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { carrier, dataUsage, internet, family, ageGroup, paymentMethod, paymentAmount, suggestedPlan } = body;

    if (carrier && dataUsage && internet && family && ageGroup) {
      await prisma.diagnosisLog.create({
        data: { 
          carrier, 
          dataUsage, 
          internet, 
          family, 
          ageGroup, 
          paymentMethod: paymentMethod || null,
          paymentAmount: paymentAmount || null,
          suggestedPlan: suggestedPlan || null 
        }
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Diagnosis API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
