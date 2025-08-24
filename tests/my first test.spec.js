const {test,expect}=
require('@playwright/test');
test('Google search',async({page})=>{
await page.goto('https://www.google.com')
await page.fill('#input','Trade nation')







})