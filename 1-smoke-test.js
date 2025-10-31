import http from 'k6/http';
import { check, sleep } from 'k6';
import { appUrl } from './helper.js';

export const options = {
    vus: 10, // number of virtual users
    duration: '30s', // test duration
};

export default function() {
    const res = http.get(appUrl);
    check(res, {
        'is status 200': (r) => r.status === 200,
        'body size is > 0': (r) => r.body.length > 0,
    });
    sleep(1);
}