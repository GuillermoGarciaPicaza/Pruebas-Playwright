import {test, expect } from '@playwright/test';

const REPO = 'Pruebas-Playwright'
const USER = 'GuillermoGarciaPicaza'
const REPOFUGAZ = 'Repo-Temporal-API'

test.beforeAll(async ({ request }) => {
    const response = await request.post('user/repos', {
        data: {
            name: REPOFUGAZ
        }
    });
    expect(response.ok()).toBeTruthy();
})

test('Puedo crear un bug en el repo temporal', async ({ request }) => {
    const newIssue = await request.post(`/repos/${USER}/${REPOFUGAZ}/issues`, {
        data: {
            title: '[Bug] Defecto 1',
            body: 'Título incorrecto',
        }
    });

    expect(newIssue.status()).toBe(201);

    
    // Aumentamos el delay a 3 segundos para dar más tiempo a GitHub
    await new Promise(resolve => setTimeout(resolve, 2000));
 
    const issues = await request.get(`/repos/${USER}/${REPOFUGAZ}/issues`);
    expect(issues.ok()).toBeTruthy();
    expect(await issues.json()).toContainEqual(expect.objectContaining({
        title: '[Bug] Defecto 1',
        body: 'Título incorrecto'
    }));
});

test('Puedo crear un bug en el repo', async ({ request }) => {
    const newIssue = await request.post(`/repos/${USER}/${REPO}/issues`, {
        data: {
            title: '[Bug] Defecto 1',
            body: 'Título incorrecto',
        }
    });

    // Aumentamos el delay a 3 segundos para dar más tiempo a GitHub
    await new Promise(resolve => setTimeout(resolve, 3000));

    expect(newIssue.status()).toBe(201);
 
    const issues = await request.get(`/repos/${USER}/${REPO}/issues`);
    expect(issues.ok()).toBeTruthy();
    expect(await issues.json()).toContainEqual(expect.objectContaining({
        title: '[Bug] Defecto 1',
        body: 'Título incorrecto'
    }));
});
 
test('Puedo crear un feature request', async ({ request }) => {
    const newIssue = await request.post(`/repos/${USER}/${REPO}/issues`, {
        data: {
            title: '[Feature] El título debe estar en negrita',
            body: 'El título de la página debe estar resaltado en negrita',
        }
    });

    // Aumentamos el delay a 3 segundos para dar más tiempo a GitHub
    await new Promise(resolve => setTimeout(resolve, 3000));

    expect(newIssue.status()).toBe(201);
 
    const issues = await request.get(`/repos/${USER}/${REPO}/issues`);
    expect(issues.ok()).toBeTruthy();
    expect(await issues.json()).toContainEqual(expect.objectContaining({
        title: '[Feature] El título debe estar en negrita',
        body: 'El título de la página debe estar resaltado en negrita'
    }));
});

test.afterAll(async ({ request }) => {
    const response = await request.delete(`/repos/${USER}/${REPOFUGAZ}`);
    expect(response.ok()).toBeTruthy();
});