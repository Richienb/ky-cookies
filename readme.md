# ky-cookies

```js
import ky from 'ky';
import withCookies from 'ky-cookies';
import {CookieJar} from 'tough-cookie';

const jar = new CookieJar();

const client = ky.extend(withCookies(jar));
```
