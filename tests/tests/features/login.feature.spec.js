// Generated from: tests\features\login.feature
import { test } from "playwright-bdd";

test.describe('ReadArticles page Testing', () => {

  test('searchbar validation', async ({ Given, When, Then, And, page }) => { 
    await Given('user is on read article page', null, { page }); 
    await When('user clicks searchbar'); 
    await And('delay 1s'); 
    await And('user clicks on desired botton'); 
    await Then('user is redirected to the desired page'); 
  });

  test('checking dropdown working for providers', async ({ Given, When, Then, And, page }) => { 
    await Given('user is on read article page', null, { page }); 
    await When('click For providers'); 
    await When('click Practo prime'); 
    await And('delay 1s'); 
    await Then('user is redirected to practo prime page'); 
  });

  test('validating Search bar', { tag: ['@validateSearchBar'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('user is on read article page', null, { page }); 
    await When('search bar is clicked diet is searched'); 
    await And('delay 1s'); 
    await Then('user is able to access to diet results'); 
  });

  test('validating Task bar', async ({ Given, When, Then, And, page }) => { 
    await Given('user is on read article page', null, { page }); 
    await When('Healthy Hair is clicked on task bar'); 
    await And('delay 1s'); 
    await Then('user is on Healthy Hair articles page'); 
  });

  test('validing whether Practo logo redirect to home page', async ({ Given, When, Then, And, page }) => { 
    await Given('user is on read article page', null, { page }); 
    await When('user tap on Practo logo in top left corner'); 
    await And('delay 1s'); 
    await Then('user is on home page'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given user is on read article page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When user clicks searchbar","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"And delay 1s","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user clicks on desired botton","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user is redirected to the desired page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":9,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given user is on read article page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When click For providers","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When click Practo prime","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And delay 1s","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then user is redirected to practo prime page","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":17,"tags":["@validateSearchBar"],"steps":[{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Given user is on read article page","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When search bar is clicked diet is searched","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And delay 1s","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then user is able to access to diet results","stepMatchArguments":[]}]},
  {"pwTestLine":29,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":30,"gherkinStepLine":24,"keywordType":"Context","textWithKeyword":"Given user is on read article page","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When Healthy Hair is clicked on task bar","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"And delay 1s","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then user is on Healthy Hair articles page","stepMatchArguments":[]}]},
  {"pwTestLine":36,"pickleLine":30,"tags":[],"steps":[{"pwStepLine":37,"gherkinStepLine":31,"keywordType":"Context","textWithKeyword":"Given user is on read article page","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"When user tap on Practo logo in top left corner","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"And delay 1s","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then user is on home page","stepMatchArguments":[]}]},
]; // bdd-data-end