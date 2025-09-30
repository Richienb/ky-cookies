import type {Options} from 'ky';
import type {CookieJar} from 'tough-cookie';

const noCookiesCredentialsValues = new Set(['omit', 'same-origin']);

export default function withCookies(jar: CookieJar): Options {
	return {
		credentials: 'include',
		hooks: {
			beforeRequest: [
				async request => {
					if (noCookiesCredentialsValues.has(request.credentials)) {
						return;
					}

					const cookieString = await jar.getCookieString(request.url);

					if (cookieString) {
						request.headers.set('cookie', cookieString);
					}
				},
			],
			afterResponse: [
				async (request, _options, response) => {
					if (noCookiesCredentialsValues.has(request.credentials)) {
						return;
					}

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
