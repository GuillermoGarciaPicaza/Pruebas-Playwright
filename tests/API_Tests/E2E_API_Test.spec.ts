import {test, expect } from '@playwright/test';

const REPO = 'Pruebas-Playwright';
const USER = 'GuillermoGarciaPicaza';

// El contexto de la solicitud es reutilizado por todas las pruebas en el archivo.
let apiContext;
 
test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
        // Todos los requests que enviamos van a este endpoint.
        baseURL: 'https://api.github.com',
        extraHTTPHeaders: {
            // Configuramos este Header como nos dicen en la docu de GitHub.
            'Accept': 'application/vnd.github.v3+json',
            // Agregamos el token de autorización a todos los requests.
            // Acá ponemos el token que generamos en GitHub.
            'Authorization': `token ${process.env.API_TOKEN}`,
        },
    });
});
 
test.afterAll(async ({ }) => {
    // Nos deshacemos de todas las respuestas al final.
    await apiContext.dispose();
});
 
test('El último issue creado es el primero en la lista', async ({ page }) => {
    const newIssue = await apiContext.post(`/repos/${USER}/${REPO}/issues`, {
        data: {
            title: '[Feature] Settings screen is displayed when "Settings" button is clicked',
        }
    });
    expect(newIssue.ok()).toBeTruthy();
 
    await page.goto(`https://github.com/${USER}/${REPO}/issues`);
    const firstIssue = page.getByTestId('issue-pr-title-link').first();
    await new Promise(resolve => setTimeout(resolve, 3000));
    await expect(firstIssue).toHaveText('[Feature] Settings screen is displayed when "Settings" button is clicked');
});