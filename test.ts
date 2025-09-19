import test from 'ava';
import {type AddressInfo} from 'node:net';
import {createServer} from 'node:http';
import {promisify} from 'node:util';
import express from 'express';

async function createHttpTestServer() {
    const server = express();
    server.set('etag', false);

    const http = createServer(server);
    // await pify(server.http.listen.bind(server.http))();
    await promisify(http.listen)();

    const url = `http://localhost:${(http.address() as AddressInfo).port}`

    const close = promisify(http.close);

    return {url, server, close};
}

// test.before(async () => {
//
// })
