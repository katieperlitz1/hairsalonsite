/**
 * Vercel serverless API backed by Firebase Firestore.
 * - GET  /api/content -> current site content JSON (or null)
 * - PUT  /api/content -> { pin, content } saves content after PIN check
 *
 * Env (Vercel):
 * - FIREBASE_PROJECT_ID
 * - FIREBASE_CLIENT_EMAIL
 * - FIREBASE_PRIVATE_KEY  (copy from service account JSON, replace \n with literal \n)
 * - ADMIN_PIN             (same value as VITE_ADMIN_PIN in the frontend)
 */

import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const DOC_PATH = 'site/content'; // collection: site, doc: content

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, PUT, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, PUT, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } });
}

function getDb() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  // Handle escaped newlines in env var
  privateKey = privateKey.replace(/\\n/g, '\n');

  if (!getApps().length) {
    initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }

  return getFirestore();
}

export async function GET() {
  const db = getDb();
  if (!db) return jsonResponse({ error: 'Content API not configured' }, 404);

  try {
    const snap = await db.doc(DOC_PATH).get();
    if (!snap.exists) return jsonResponse(null);
    return jsonResponse(snap.data().content || null);
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

export async function PUT(request) {
  const adminPin = process.env.ADMIN_PIN;
  const db = getDb();
  if (!db) return jsonResponse({ error: 'Content API not configured' }, 404);
  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Invalid JSON' }, 400);
  }
  const { pin, content } = body;
  if (adminPin && pin !== adminPin) return jsonResponse({ error: 'Wrong PIN' }, 401);
  if (!content || typeof content !== 'object') return jsonResponse({ error: 'Missing content' }, 400);

  try {
    await db.doc(DOC_PATH).set({ content }, { merge: true });
    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

export async function POST(request) {
  return PUT(request);
}
