import http from 'k6/http';
import { check, sleep } from 'k6';
import { appUrl } from './helper.js';

export const options = {
    stages: [
        { duration: '1m', target: 50 }, // ramp up to 50 users
        { duration: '3m', target: 50 }, // stay at 50 users
        { duration: '1m', target: 0 }, // ramp down to 0 users
    ],
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% of requests should be below 500ms
        http_req_failed: ['rate<0.01'], // error rate should be less than 1%
    },
};

export default function() {
    const res = http.get(appUrl);
    check(res, {
        'is status 200': (r) => r.status === 200,
        'body size is > 0': (r) => r.body.length > 0,
    });
    sleep(1);
}