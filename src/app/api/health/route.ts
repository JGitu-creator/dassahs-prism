import { NextResponse } from 'next/server';
import { getFourTierHealthMetadata } from '@/lib/server/prism-router';

export async function GET() {
  const routing = getFourTierHealthMetadata();
  return NextResponse.json(
    {
      ok: true,
      status: 'ok',
      service: 'dassahs-prism',
      fourTierEnabled: routing.fourTierEnabled,
      groqModels: routing.groqModels,
      tier3Model: routing.tier3Model,
      mistralModel: routing.mistralModel,
      multimodalLane: routing.multimodalLane,
      groqVisionDeferred: routing.groqVisionDeferred,
      openRouterPool: routing.openRouterPool,
      providers: routing.providers,
      shadowMode: process.env.PRISM_SHADOW_MODE === 'true',
      timestamp: new Date().toISOString(),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
