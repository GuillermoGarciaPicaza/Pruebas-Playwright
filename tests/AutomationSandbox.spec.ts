import { test, Browser, Page, expect } from '@playwright/test';
import { Sandbox } from './Pages/SandboxPage';
(async () => {
    let browser: Browser;
    let page: Page;

    let textoAEscribir = 'ola que tal'
 
    test.describe('Navegación en www.freerangetesters.com', () => {
        test('Click en Boton ID dinamico', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })

            await test.step('Click en el boton con ID dinamico', async() => {
                await page.getByRole('button', { name: 'Hacé click para generar un ID ' }).click(); 
                //la espera por defecto de PW es de 5 segundos           
                await expect (page.getByText('OMG, aparezco después de 3')).toBeVisible();
            })


        })

        test('Lleno campo de texto en Sandbox de Automation', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Puedo ingresar texto en el campo Aburrido texto', async () => {
                await expect(page.getByRole('textbox', { name: 'Un aburrido texto' }), 'El campo de texto no admite edición.').toBeEditable();
                //se puede usar un .type
                await page.getByRole('textbox', { name: 'Un aburrido texto' }).fill(textoAEscribir);
                await expect(page.getByRole('textbox', { name: 'Un aburrido texto' }), 'El campo de texto no admite edición.').toHaveValue(textoAEscribir);
            })
            
        })

        test('Puedo seleccionar checkboxes', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Puedo marcar checkbox Pasta', async () => {
                //await page.getByRole('checkbox', { name: 'Pasta 🍝' }).check();
                //await expect (page.getByLabel('Pasta 🍝')).toBeChecked();
                const sandbox = new Sandbox(page);
                await sandbox.checkPasta();
                await expect(sandbox.pastaCheckbox, 'El checkbox no estaba seleccionado').toBeChecked();
                
            })
            await test.step('Puedo desmarcar el checkbox Pasta', async () => {
                await page.getByRole('checkbox', { name: 'Pasta 🍝' }).uncheck();
                await expect (page.getByLabel('Pasta 🍝')).not.toBeChecked();
            })
            
        })

        test('Ejemplo de Soft Assertions', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Valido que todos los elementos de los checkboxes son los correctos', async () => {
                await expect.soft(page.getByText('Pizza 🍕'), 'No se encontró el elemento Pizza 🍕').toBeVisible();
                await expect.soft(page.getByText('Hamburguesa 🍔'), 'No se encontró el elemento Hamburguesa 🍔').toBeVisible();
                await expect.soft(page.getByText('Pasta 🍝'), 'No se encontró el elemento Pasta 🍝').toBeVisible();
                await expect.soft(page.getByText('Helado 🍧'), 'No se encontró el elemento Helado 🍧').toBeVisible();
                await expect.soft(page.getByText('Torta 🍰'), 'No se encontró el elemento Torta 🍰').toBeVisible();
            })
 
        })

        //si no se marcan el checkbox y el radiobutton a la vez es porque se navega a la pagina de nuevo, reseteandose
        test('Puedo seleccionar radiobuttons', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Puedo marcar radiobutton No', async () => {
                await page.getByRole('radio', { name: 'No' }).check();
                await expect(page.getByRole('radio', { name: 'No' }), "El button no está marcado").toBeChecked();
            })
            
        })

        test('Los items del dropdown deportes son los esperados', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation', async () => {
                await page.goto("https://thefreerangetester.github.io/sandbox-automation-testing/");
            })
            await test.step('Valido que el contenido de la lista de deportes es el esperado', async () => {
                
                const deportes = ['Fútbol', 'Tennis', 'Basketball']
                for (let opcion of deportes){
                    const elemento = await page.$(`select#formBasicSelect > option:is(:text("${opcion}"))`)
                    if (elemento){
                        console.log(`La opcion '${opcion}' esta presente.`);
                    } else{
                        throw new Error(`La opcion '${opcion}' no esta presente.`)
                    }
                }
                //const dropdownDeportes = page.locator('formBasicSelect')
                //await expect(dropdownDeportes).toHaveValues(['Fútbol', 'Tennis', 'Basketball']);
            })
            
            
        })
        

        test('Puedo seleccionar un deporte en el Dropdown', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Escojo Tennis en el Dropdown', async () => {
                //elemento tipo 'select'
                await page.getByLabel('Dropdown').selectOption("Tennis")
            })
            
        })

        //no es un dropdown tipo select
        test('Puedo seleccionar un día de la semana en el Dropdown', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Escojo Martes en el Dropdown', async () => {
                await page.getByRole('button', { name: 'Día de la semana' }).click();
                await page.getByRole('link', { name: 'Martes' }).click();
            })
            
        })

        test('Valido la columna Nombres de la tabla estática', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
 
            await test.step('Puedo validar los elementos para la columna Nombre de la tabla estática', async () => {
                const valoresColumnaNombres = await page.$$eval('h2:has-text("Tabla estática") + table tbody tr td:nth-child(2)', elements => elements.map(element => element.textContent));
                const nombresEsperados = ['Messi', 'Ronaldo', 'Mbappe'];
                //Saca una screen y la adjunta aunque el caso pase.
                await test.info().attach('screenshot', {
                    body: await page.screenshot(),
                    contentType: 'image/png',
                })
                expect(valoresColumnaNombres).toEqual(nombresEsperados);
            })
 
        })

        test('Valido que todos los valores cambian en la tabla dinámica luego de un reload', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
 
            await test.step('Valido que los valores cambiaron al hacer un reload a la web', async () => {
                //Creamos un arreglo con todos los valores de la tabla dinámica
                const valoresTablaDinamica = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
                console.log(valoresTablaDinamica);
 
                //Hacemos una recarga para que cambien los valores
                await page.reload();
 
                //Creamos un segundo arreglo con los valores luego de la recarga
                const valoresPostReload = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
                console.log(valoresPostReload);
 
                //Validamos que todos los valores cambiaron para cada celda.
                expect(valoresTablaDinamica).not.toEqual(valoresPostReload);
 
            })
 
 
        })

        test('Validando dentro de un popup', async ({ page }) => {
            await test.step('Dado que navego al sandbox', async () => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
 
            await test.step('Cuando hago click en el botón popup', async () => {
                await page.getByRole('button', { name: 'Mostrar popup' }).click();
            })
 
            await test.step('Puedo validar un elemento dentro del popup', async () => {
                await expect(page.getByText('¿Viste? ¡Apareció un Pop-up!')).toHaveText('¿Viste? ¡Apareció un Pop-up!');
                await page.getByRole('button', { name: 'Cerrar' }).click();
            })
 
 
        })

        test.fixme('Puedo subir archivos al Automation Sandbox', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Agrego archivos para ser subidos', async () => {
                await page.getByRole('Upload file').setInputFiles(['pathAlArchivo.pdf', 'Invoice1.pdf'])
                //con esta linea se eliminan los archivos
                await page.getByRole('Upload file').setInputFiles()

            })
            
        })

        test.skip('Puedo hacer drag and drop de elementos en el Automation Sandbox', async ({page}) => {
            await test.step('Navego al Sandbox de Automation', async() => {
                await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
            })
            await test.step('Agrego archivos para ser subidos', async () => {
                await page.getByTestId('DragFrom').dragTo(page.getByTestId('DragTo'));

            })
            
        })

    })
})();