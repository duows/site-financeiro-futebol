import { NextResponse } from 'next/server';
import { teamsInfo } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json(teamsInfo);
}