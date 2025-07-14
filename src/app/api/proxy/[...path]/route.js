async function proxyHandler(request, { params }) {
    const path = params.path ? params.path.join("/") : "";

    const remoteUrl = new URL(process.env.NEXT_PUBLIC_API_BASE_URL);
    remoteUrl.pathname = "/" + path;
    remoteUrl.search = new URL(request.url).search;

    const reqHeaders = new Headers(request.headers);
    const host = reqHeaders.get("host");
    reqHeaders.delete("host");

    const hasBody = !["GET", "HEAD"].includes(request.method);
    const body = hasBody ? await request.text() : undefined;

    const fetchInit = {
        method: request.method,
        headers: reqHeaders,
        body: body,
    };

    const remoteRes = await fetch(remoteUrl.toString(), fetchInit);

    const newHeaders = new Headers();
    remoteRes.headers.forEach((value, key) => {
        if (key.toLowerCase() === "set-cookie") {
            const modifiedCookie = value.replace(
                /Domain=\.?[\w.-]+/i,
                `Domain=${host.split(":")[0]}`,
            );

            newHeaders.append("set-cookie", modifiedCookie);
        } else {
            newHeaders.set(key, value);
        }
    });

    const responseBody = await remoteRes.arrayBuffer();

    return new Response(responseBody.byteLength === 0 ? null : responseBody, {
        status: remoteRes.status,
        headers: newHeaders,
    });
}

export async function GET(request, context) {
    return proxyHandler(request, context);
}

export async function POST(request, context) {
    return proxyHandler(request, context);
}

export async function PATCH(request, context) {
    return proxyHandler(request, context);
}

export async function DELETE(request, context) {
    return proxyHandler(request, context);
}
