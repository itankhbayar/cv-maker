export async function GET() {
  return Response.json({
    ok: true,
    service: "cv-maker-mn",
    checkedAt: new Date().toISOString(),
  });
}
