// import { Page, expect } from '@playwright/test';

// export class SearchPage {
//   constructor(private page: Page) {}

//   // Locators
//   searchInput = '#searchBar';
//   searchButton = 'span.icon-ic_search_system';

//   // Actions
//   async navigate() {
//     await this.page.goto(
//       'https://www.practo.com/healthfeed/know-your-back-pain-know-your-back-muscles-31949/post'
//     );
//   }

//   async searchFor(text: string) {
//     await this.page.fill(this.searchInput, text);
//     await this.page.locator(this.searchButton).click();
//   }

//   async verifyUrl() {
//     await expect(this.page).toHaveURL(/healthfeed/);
//   }
// }


import { Page, expect } from '@playwright/test';

export class ReadArticlePage {
  constructor(public page: Page) {}

  // 🔹 Locators
  searchInput = '#searchBar';
  searchButton = 'span.icon-ic_search_system';
  practoLogo = "//span[contains(@class,'practo-logo')]";
  forProviders = "//span[contains(@class,'u-d-item') and text() = 'For Providers']";
  practoPrime = "//a[contains(@class,'nav-inter') and text() = 'Practo Prime']";
  healthyHairTab = 'role=link[name="Healthy Hair"]';

  // 🔹 Navigation
  async navigate() {
    await this.page.goto(
      'https://www.practo.com/healthfeed/know-your-back-pain-know-your-back-muscles-31949/post'
    );
  }

  // 🔹 Actions
  async clickSearchBar() {
    await this.page.click(this.searchInput);
  }

  async search(text: string) {
  await this.page.fill(this.searchInput, text);
  await this.page.locator(this.searchButton).click();
  await this.page.waitForLoadState('networkidle');
}

  async clickForProviders() {
    await this.page.locator(this.forProviders).click();
  }

  async clickPractoPrime() {
    await this.page.locator(this.practoPrime).click();
  }

  async clickHealthyHair() {
    await this.page.getByRole('link', { name: 'Healthy Hair' }).click();
  }

  async clickPractoLogo() {
    await this.page.locator(this.practoLogo).click();
  }

  // 🔹 Validations
  async verifyHealthFeedPage() {
    await expect(this.page).toHaveURL(/healthfeed/);
  }

  async verifyPractoPrimePage() {
    await expect(this.page).toHaveURL('https://www.practo.com/providers/prime');
  }

  async verifyDietResults() {
    await expect(
      this.page.locator("//h2[contains(text(),'Liquid Diet')]")
    ).toBeVisible();
  }

  async verifyHealthyHairPage() {
    await expect(
      this.page.getByRole('heading', { name: /Healthy Hair/i })
    ).toBeVisible();
  }

  async verifyHomePage() {
    await expect(this.page).toHaveURL('https://www.practo.com/');
  }

  async timeoutPage(){
    await this.page.waitForTimeout(2000);
  }
}