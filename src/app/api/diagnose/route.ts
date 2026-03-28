import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { carrier, dataUsage, internet, family, ageGroup, paymentMethod, paymentAmount, suggestedPlan } = body;

    // Vercel環境ではSQLiteが使えないため、ログ保存はベストエフォートで実行
    try {
      const prisma = (await import('@/lib/prisma')).default;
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
    } catch (dbError) {
      // DB接続エラーの場合はログ保存をスキップ（診断自体は正常に動作させる）
      console.warn('DB save skipped (likely serverless environment):', dbError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Diagnosis API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
