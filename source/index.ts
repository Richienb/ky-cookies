import type {Options} from 'ky';
import type {CookieJar} from 'tough-cookie';

export default function withCookies(jar: CookieJar): Options {
	return {
		hooks: {
			beforeRequest: [
				async request => {
					const cookieString = await jar.getCookieString(request.url);

					if (cookieString) {
						request.headers.set('cookie', cookieString);
					}
				},
			],
			afterResponse: [
				async (request, _options, response) => {
					const setCookieHeaders = response.headers.getSetCookie();

					if (setCookieHeaders) {
						for (const header of setCookieHeaders) {
							await jar.setCookie(header, request.url);
						}
					}
				},
			],
		},
	};
}
