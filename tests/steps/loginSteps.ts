
// import{test,expect} from '@playwright/test'
// import{createBdd} from 'playwright-bdd'
// import { SearchPage } from '../../pages/searchPage';
// const {Given,When,Then}=createBdd();


// Given('user is on read article page', async ({ page }) => {
//   const searchPage = new SearchPage(page);
//   await searchPage.navigate();
// });

// When('user searches for diet', async ({ page }) => {
//   const searchPage = new SearchPage(page);
//   await searchPage.searchFor('diet');
// });

// Then('user is redirected to the desired page', async ({ page }) => {
//   const searchPage = new SearchPage(page);
//   await searchPage.verifyUrl();
// });




// Then('user is redirected to the desired page', async ({page}) => {
//   // Step: Then user is redirected to the desired page
//     await expect.soft(page.url()).toBe("https://www.practo.com/healthfeed/know-your-back-pain-know-your-back-muscles-31949/post");
//   // From: tests\features\login.feature:7:1
// });


// Given('click Practo prime', async ({page}) => {
//   // Step: And click Practo prime
//    await page.locator("//a[contains(@class,'nav-inter') and text() = 'Practo Prime']").click();
//   // From: tests\features\login.feature:11:1
// });

// Then('user is redirected to practo prime page', async ({page}) => {
//   // Step: Then user is redirected to practo prime page
//   await expect.soft(page.url()).toBe("https://www.practo.com/providers/prime");
//   // From: tests\features\login.feature:12:1
// });

// When('delay 1s', async ({page}) => {
//   // Step: And delay 1s
//   await page.waitForTimeout(1000);
//   // From: tests\features\login.feature:5:1
// });

// When('click For providers', async ({page}) => {
//   // Step: When click For providers
//   await page.locator("//span[contains(@class,'u-d-item') and text() = 'For Providers']").click();
//   // From: tests\features\login.feature:11:1
// });


// When('search bar is clicked diet is searched', async ({page}) => {
//   await page.waitForTimeout(1000);

//   // Step: When diet is searched
//     await page.locator("#searchBar").fill("diet");
//     await page.locator("//span[contains(@class,'icon-ic_search_system')]").click();

//   // From: tests\features\login.feature:20:1
// });

// Then('user is able to access to diet results', async ({page}) => {
//   await page.waitForTimeout(1000);

//   // Step: Then user is able to access to diet results
//   // From: tests\features\login.feature:22:1
//    await expect.soft(
//   page.locator("//h2[contains(@class,'horizontal-card-title') and text()='Liquid Diet' ]")
// ).toContainText('Liquid Diet');

// });

// When('Healthy Hair is clicked on task bar', async ({ page }) => {
//   await page.getByRole('link', { name: 'Healthy Hair' }).click();
// });


// Then('user is on Healthy Hair articles page', async ({ page }) => {
//   await expect(
//     page.getByRole('heading', { name: /Articles on Healthy Hair/i })
//   ).toBeVisible();

//   await expect(
//     page.locator('div.super-tag.selected')
//   ).toHaveAttribute('title', 'Healthy Hair');


// });


// When('user tap on Practo logo in top left corner', async ({page}) => {
//   // Step: When user tap on Practo logo in top left corner
//     await page.locator("//span[contains(@class,'practo-logo')]").click();

//   // From: tests\features\login.feature:32:1
// });

// Then('user is on home page', async ({page}) => {
//   // Step: Then user is on home page
//     await expect.soft(page.url()).toBe("https://www.practo.com/");
//   // From: tests\features\login.feature:34:1
// });


import { createBdd } from 'playwright-bdd';
import { ReadArticlePage } from '../../pages/searchPage';


const { Given, When, Then } = createBdd();

let articlePage: ReadArticlePage;

Given('user is on read article page', async ({ page }) => {
  articlePage = new ReadArticlePage(page);
  await articlePage.navigate();
});

When('user clicks searchbar', async () => {
  await articlePage.clickSearchBar();
});

When('user searches for diet', async () => {
  await articlePage.search('diet');
});

Then('user is redirected to the desired page', async () => {
  await articlePage.verifyHealthFeedPage();
});

// Providers
When('click For providers', async () => {
  await articlePage.clickForProviders();
});

When('click Practo prime', async () => {
  await articlePage.clickPractoPrime();
});

Then('user is redirected to practo prime page', async () => {
  await articlePage.verifyPractoPrimePage();
});

// Diet results
Then('user is able to access to diet results', async () => {
  await articlePage.timeoutPage();
  await articlePage.verifyDietResults();
});

// Healthy Hair
When('Healthy Hair is clicked on task bar', async () => {
  await articlePage.clickHealthyHair();
});

Then('user is on Healthy Hair articles page', async () => {
  await articlePage.verifyHealthyHairPage();
});

// Logo
When('user tap on Practo logo in top left corner', async () => {
  await articlePage.clickPractoLogo();
});

Then('user is on home page', async () => {
  await articlePage.verifyHomePage();
});

// 🔹 Missing Steps Fix

When('delay 1s', async () => {
  await articlePage.page.waitForTimeout(1000);
});

When('user clicks on desired botton', async () => {
  // Assuming this is search button click
  await articlePage.search('diet');
});

When('search bar is clicked diet is searched', async () => {
  await articlePage.clickSearchBar();
  await articlePage.search('diet');
});