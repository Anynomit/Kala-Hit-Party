import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

type FallbackStore = {
  members: Record<string, { createdAt: string; userAgent: string | null }>;
};

const fallbackPath = path.join(process.cwd(), "data", "members-fallback.json");
let prismaClient: any;

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  return forwarded?.split(",")[0]?.trim() || realIp || "local-device";
}

function hashIp(ip: string) {
  return createHash("sha256")
    .update(`${ip}:${process.env.MEMBER_HASH_SALT ?? "khp-local-development-salt"}`)
    .digest("hex");
}

async function readFallback(): Promise<FallbackStore> {
  try {
    const raw = await readFile(fallbackPath, "utf8");
    return JSON.parse(raw) as FallbackStore;
  } catch {
    return { members: {} };
  }
}

async function writeFallback(store: FallbackStore) {
  await mkdir(path.dirname(fallbackPath), { recursive: true });
  await writeFile(fallbackPath, JSON.stringify(store, null, 2), "utf8");
}

async function getFallbackCount() {
  const store = await readFallback();
  return Object.keys(store.members).length;
}

function getPrisma() {
  if (prismaClient) {
    return prismaClient;
  }

  const runtimeRequire = eval("require") as NodeRequire;
  const { PrismaClient } = runtimeRequire("@prisma/client");

  prismaClient = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"]
  });

  return prismaClient;
}

export async function GET() {
  try {
    const prisma = getPrisma();
    const count = await prisma.member.count();
    return NextResponse.json({ count, storage: "prisma" });
  } catch {
    const count = await getFallbackCount();
    return NextResponse.json({ count, storage: "json-fallback" });
  }
}

export async function POST(request: NextRequest) {
  const ipHash = hashIp(getClientIp(request));
  const userAgent = request.headers.get("user-agent");

  try {
    const prisma = getPrisma();
    const existing = await prisma.member.findUnique({
      where: { ipHash }
    });

    if (!existing) {
      await prisma.member.create({
        data: {
          ipHash,
          userAgent
        }
      });
    }

    const count = await prisma.member.count();

    return NextResponse.json({
      count,
      joined: true,
      alreadyJoined: Boolean(existing),
      storage: "prisma"
    });
  } catch {
    const store = await readFallback();
    const existing = Boolean(store.members[ipHash]);

    if (!existing) {
      store.members[ipHash] = {
        createdAt: new Date().toISOString(),
        userAgent
      };
      await writeFallback(store);
    }

    return NextResponse.json({
      count: Object.keys(store.members).length,
      joined: true,
      alreadyJoined: existing,
      storage: "json-fallback"
    });
  }
}
