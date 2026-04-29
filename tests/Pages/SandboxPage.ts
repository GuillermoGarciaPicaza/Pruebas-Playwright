import {type Locator, type Page} from '@playwright/test'

export class Sandbox{
    //conviene anotar qué tipo de elemento estamos creando en cada momento para una mejor compresion global. Un checkbox, un boton...
    readonly page: Page;
    readonly pastaCheckbox: Locator;

    constructor(page:Page){
        this.page = page;
        this.pastaCheckbox = page.getByLabel('Pasta 🍝');
    }

    async checkPasta(){
        await this.pastaCheckbox.check();
    }

}

