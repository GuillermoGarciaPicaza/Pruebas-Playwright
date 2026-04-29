import{test, Browser, Page, expect} from '@playwright/test';


let browser: Browser;
let page: Page;

test.describe('Navegación en www.freerangetesters.com', () => {
    test('Los links principales redirigen correctamente', async ({page}) =>{
        await test.step('Estando en la web principal www.freerangetesters.com', async() =>{
            page.goto('https://www.freerangetesters.com');
            //el titulo de la pestaña es el indicado
            await expect(page).toHaveTitle('Free Range Testers')

        })

        await test.step('Cuando hago clic en "Cursos"', async() => {
            page.locator('#page_header').getByRole('link', {name: 'Cursos', exact: true}).click();
            await page.waitForURL('**/cursos');
        })

        await test.step('Soy redirigido a la seccion de titulo "Cursos"', async () => {
            //el titulo de la pestaña es el indicado
            await expect(page).toHaveTitle('Cursos')
        }) 
    })
}

) 