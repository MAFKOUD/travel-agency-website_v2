import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Proxy désactivé - Supabase n'est plus utilisé
export async function proxy(request: NextRequest) {
  // Passe la requête sans modification
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
