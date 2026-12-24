import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Normalize uppercase device URLs.
  const deviceCaseMatch = pathname.match(/^\/devices\/([^/]+)\/?$/i);

  if (deviceCaseMatch && deviceCaseMatch[1] !== deviceCaseMatch[1].toLowerCase()) {
    const url = request.nextUrl.clone();
    url.pathname = "/devices/" + deviceCaseMatch[1].toLowerCase() +
      (pathname.endsWith("/") ? "/" : "");
    return NextResponse.redirect(url, 301);
  }

  // Protect shared products administration.
  if (
    pathname.startsWith("/admin/devices") &&
    process.env.SUPABASE_PRODUCTS_URL &&
    process.env.SUPABASE_PRODUCTS_PUBLISHABLE_KEY
  ) {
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
            values.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options)
            );
          },
        },
      }
    );

    if (
      pathname === "/admin/devices/login" ||
      pathname.startsWith("/admin/devices/login/")
    ) {
      return response;
    }

    const {
      data: { user },
      error,
    } = await products.auth.getUser();

    if (error || !user) {
      return NextResponse.redirect(new URL("/admin/devices/login", request.url));
    }

    const { data: admin, error: adminError } = await products
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !admin) {
      return NextResponse.redirect(new URL("/admin/devices/login", request.url));
    }

    return response;
  }

  // Public device pages: let the original /devices/[slug] route handle requests.
  if (/^\/devices\/([^/]+)\/?$/.test(pathname)) {
    return NextResponse.next({ request });
  }
  // Protect account pages with the website account session.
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
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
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
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    "/account/:path*",
    "/devices/:slug",
    "/admin/devices/:path*",
  ],
};
