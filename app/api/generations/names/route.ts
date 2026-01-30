import { NextResponse } from 'next/server';

const API_BASE = 'https://pokeapi.co/api/v2';

export async function GET() {
  try {
    const res = await fetch(`${API_BASE}/generation?limit=10000`);
    if (!res.ok) return NextResponse.json({ items: [], count: 0 }, { status: 200 });
    const data = await res.json();
    const items = data.results.map((r: { name: string; url: string }) => {
      const parts = r.url.split('/').filter(Boolean);
      const id = Number(parts[parts.length - 1]);
      return { name: r.name, id };
    });
    return NextResponse.json({ items, count: data.count });
  } catch (err) {
    return NextResponse.json({ items: [], count: 0 });
  }
}
