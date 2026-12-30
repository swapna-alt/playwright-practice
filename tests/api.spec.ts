import { test, expect } from '@playwright/test';

const baseUrl = 'https://jsonplaceholder.typicode.com';

test('getting user 1 returns the right name', async ({ request }) => {
  // Send the request
  const response = await request.get(`${baseUrl}/users/1`);

  // Expected: status 200 means OK
  expect(response.status()).toBe(200);

  // Expected: the data is right
  const user = await response.json();
  expect(user.name).toBe('Leanne Graham');
});

test('creating a post returns the new post', async ({ request }) => {
  const response = await request.post(`${baseUrl}/posts`, {
    data: { title: 'My first post', body: 'Hello', userId: 1 },
  });

  // Expected: status 201 means created
  expect(response.status()).toBe(201);

  const post = await response.json();
  expect(post.title).toBe('My first post');
});

test('getting user 1 returns the right email', async ({ request }) => {
  // Send the request
  const response = await request.get(`${baseUrl}/users/1`);

  // Expected: status 200 means OK
  expect(response.status()).toBe(200);

  // Expected: the data is right
  const user = await response.json();
  expect(user.email).toBe('Sincere@april.biz');
});

test('User not found', async ({ request }) => {
  // Send the request
  const response = await request.get(`${baseUrl}/users/9999`);

  // Expected: status 404 means not OK
  expect(response.status()).toBe(404);

 
});