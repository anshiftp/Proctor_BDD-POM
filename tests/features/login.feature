Feature:ReadArticles page Testing                                                                                        
Scenario:searchbar validation                                                                  
Given user is on read article page                                                          
When user clicks searchbar
And delay 1s                                                  
And user clicks on desired botton              
Then user is redirected to the desired page

Scenario:checking dropdown working for providers
Given user is on read article page                                                          
When click For providers
When click Practo prime
And delay 1s
Then user is redirected to practo prime page

@validateSearchBar
Scenario:validating Search bar
Given user is on read article page                                                          
When search bar is clicked diet is searched
And delay 1s
Then user is able to access to diet results

Scenario:validating Task bar
Given user is on read article page                                                          
When Healthy Hair is clicked on task bar
And delay 1s
Then user is on Healthy Hair articles page


Scenario:validing whether Practo logo redirect to home page
Given user is on read article page                                                          
When user tap on Practo logo in top left corner
And delay 1s
Then user is on home page



