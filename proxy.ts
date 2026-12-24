import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin/devices") &&
      process.env.SUPABASE_PRODUCTS_URL && process.env.SUPABASE_PRODUCTS_PUBLISHABLE_KEY) {
    let response = NextResponse.next({ request });
    const products = createServerClient(
      process.env.SUPABASE_PRODUCTS_URL,
      process.env.SUPABASE_PRODUCTS_PUBLISHABLE_KEY,
      {
        cookieOptions: { name: "gps-products-auth" },
        cookies: {
          getAll: () => request.cookies.getAll(),
          setAll(values) {
            values.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            values.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      }
    );
    await products.auth.getUser();
    return response;
  }
  const devicePath = request.nextUrl.pathname.match(/^\/devices\/([^/]+)\/?$/);
  if (devicePath && process.env.SUPABASE_PRODUCTS_URL && process.env.SUPABASE_PRODUCTS_PUBLISHABLE_KEY) {
    const url = request.nextUrl.clone();
    url.pathname = "/catalog/" + devicePath[1];
    return NextResponse.rewrite(url);
  }
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/account/:path*", "/devices/:slug", "/admin/devices/:path*"],
};
