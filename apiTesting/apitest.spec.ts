import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';
interface Post { id?: number; title: string; body: string; userId: number; }

test.describe('JSONPlaceholder API Testing with Playwright & TypeScript', () => {
    test('GET - retrieve a single post',
        async ({ request }) => {
            const response = await request.get(`${BASE_URL}/posts/1`);
            expect(response.ok()).toBeTruthy();
            expect(response.status()).toBe(200);

            
            const responseBody: Post = await response.json();
            expect(responseBody.id).toBe(1);
            expect(responseBody.title).toBeDefined();
            expect(responseBody.userId).toBeDefined();
        });
   
        test('POST - create a new post', async ({ request }) => {
        const newPost: Post =
            { title: 'Playwright API Testing in TS', 
                body:'Testing REST APIs using Playwright and TypeScript.',
                  userId: 1
                 };


                  const response = await request.post(`${BASE_URL}/posts`, { data: newPost, }); 
                  expect(response.status()).toBe(201); 
                  const responseBody: Post =
                   await response.json(); 
                   expect(responseBody.title).toBe(newPost.title); 
                   expect(responseBody.body).toBe(newPost.body); 
                   expect(responseBody.userId).toBe(newPost.userId);
                   expect(responseBody.id).toBeDefined();
    });

    test('PUT - fully update a post', async ({ request }) => {
        const updatedData: Post =
            { id: 1, title: 'Fully Updated Title TS', body:
                 'Fully updated body content in TypeScript.', userId: 1, };
                  const response = await request.put(`${BASE_URL}/posts/1`,
                     { data: updatedData, }); expect(response.ok()).toBeTruthy();
                      expect(response.status()).toBe(200);
                       const responseBody: Post = await response.json();
                        expect(responseBody.title).toBe(updatedData.title);
                         expect(responseBody.body).toBe(updatedData.body);
    });

    test('PATCH - partially update a post title', async ({ request }) => { const partialData: Partial<Post> = { title: 'Patched Title Only TS', }; const response = await request.patch(`${BASE_URL}/posts/1`, { data: partialData, }); expect(response.ok()).toBeTruthy(); expect(response.status()).toBe(200); const responseBody: Post = await response.json(); expect(responseBody.title).toBe(partialData.title); }); test('DELETE - delete a post', async ({ request }) => {
        const response = await request.patch(`${BASE_URL}/posts/1`); 
        expect(response.ok()).toBeTruthy(); expect(response.status()).toBe(200);
         const responseBody = await response.json();
        expect(responseBody).toEqual({});
    });

    test('Delete - delete a posted title', async ({ request }) => { const partialData: Partial<Post> = { title: 'Patched Title Only TS', }; const response = await request.patch(`${BASE_URL}/posts/1`, { data: partialData, }); expect(response.ok()).toBeTruthy(); expect(response.status()).toBe(200); const responseBody: Post = await response.json(); expect(responseBody.title).toBe(partialData.title); }); test('DELETE - delete a post', async ({ request }) => {
        const response = await request.delete(`${BASE_URL}/posts/1`); 
        expect(response.ok()).toBeTruthy(); expect(response.status()).toBe(200);
         const responseBody = await response.json();
        expect(responseBody).toEqual({});
    });
});