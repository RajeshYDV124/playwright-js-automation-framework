class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async navigateTo(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getCurrentUrl() {
    return this.page.url();
  }
}

module.exports = BasePage;
