const { Builder, By, until, Select } = require('selenium-webdriver');
const assert = require('assert');

describe('Saucedemo Automation - Login & Sort A-Z', function () {
  this.timeout(60000); // batas waktu 60 detik per test
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('Sukses Login', async function () {
    await driver.get('https://www.saucedemo.com/');

    // input username dan password
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    // tunggu halaman inventory tampil
    await driver.wait(until.urlContains('inventory.html'), 10000);

    const currentUrl = await driver.getCurrentUrl();
    assert.ok(currentUrl.includes('inventory.html'), 'Login gagal!');
  });

  it('Urutkan Produk dari A-Z', async function () {
    // dropdown sort
    const sortSelect = await driver.findElement(By.className('product_sort_container'));
    const select = new Select(sortSelect);
    await select.selectByValue('az');

    // ambil semua nama produk
    const items = await driver.findElements(By.className('inventory_item_name'));
    const names = [];
    for (let item of items) {
      names.push(await item.getText());
    }

    // buat array sorted untuk pembanding
    const sortedNames = [...names].sort();
    assert.deepStrictEqual(names, sortedNames, 'Produk tidak terurut A-Z!');
  });
});