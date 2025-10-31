import http from 'k6/http';
import { check, sleep } from 'k6';
import { appUrl } from './helper.js';

export const options = {
    stages: [
        { duration: '10s', target: 20 }, // ramp up to 20 users
        { duration: '10s', target: 10000 }, // spike to 10000 users
        { duration: '30s', target: 10000 }, // ramp down to 10000 users
        { duration: '10s', target: 0 }, // ramp down to 0 users
    ],
};

export default function() {
    const res = http.get(appUrl);
    check(res, {
        'is status 200': (r) => r.status === 200,
        'body size is > 0': (r) => r.body.length > 0,
    });
    sleep(1);
}