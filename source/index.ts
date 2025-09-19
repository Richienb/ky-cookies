import type {Options} from 'ky';
import { CookieJar } from 'tough-cookie'

export default function kyCookies({cookieJar = new CookieJar()}): Options {
    return {
        hooks: {
            beforeRequest: [
                async (request) => {
                    const cookieString = await cookieJar.getCookieString(request.url);

                    if (cookieString) {
                        request.headers.set('cookie', cookieString);
                    }
                }
            ],
            afterResponse: [
                async (request, _options, response) => {
                    const setCookieHeaders = response.headers.getSetCookie()

                    if (setCookieHeaders) {
                        for (const header of setCookieHeaders) {
                            await cookieJar.setCookie(header, request.url);
                        }
                    }
                }
            ]
        }
    }
}
