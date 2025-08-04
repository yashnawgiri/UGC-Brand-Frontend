import Cookies from "js-cookie";

// Get the domain from environment variables or use a sensible default
const getDomain = (): string | undefined => {
    const domain = process.env.NEXT_PUBLIC_COOKIE_DOMAIN || undefined;
    return domain;
};

// Helper to determine if we're in production mode
const isProduction = process.env.NODE_ENV === "production";

/**
 * Set a cookie with appropriate attributes for both local and production environments
 */
export const setCookie = (
    name: string,
    value: string,
    options: Cookies.CookieAttributes = {}
) => {
    const domain = getDomain();

    // Default options that work well in both environments
    const cookieOptions: Cookies.CookieAttributes = {
        expires: 7, // 7 days
        path: "/",
        secure: isProduction, // Only use secure in production
        sameSite: isProduction ? "none" : "lax", // Use 'none' for cross-site in production
        ...options,
    };

    // Only add domain if it's specified
    if (domain) {
        cookieOptions.domain = domain;
    }

    // Log for debugging
    console.log(
        `Setting cookie: ${name} with domain: ${domain}, secure: ${cookieOptions.secure}, sameSite: ${cookieOptions.sameSite}`
    );

    try {
        Cookies.set(name, value, cookieOptions);

        // Verify the cookie was set
        const cookie = Cookies.get(name);
        console.log(
            `Cookie verification: ${name} = ${cookie ? "set" : "not set"}`
        );
    } catch (err) {
        console.error("Error setting cookie:", err);
    }
};

/**
 * Get a cookie value
 */
export const getCookie = (name: string): string | undefined => {
    return Cookies.get(name);
};

/**
 * Remove a cookie
 */
export const removeCookie = (name: string) => {
    const domain = getDomain();
    const options: Cookies.CookieAttributes = {
        path: "/",
    };

    if (domain) {
        options.domain = domain;
    }

    Cookies.remove(name, options);
};
