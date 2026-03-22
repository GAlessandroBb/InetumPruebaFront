Feature: Complete purchase flow

Scenario: User completes a purchase
    Given I am on the login page
    When I login with valid credentials
    And I add a product to the cart
    And I go to checkout
    And I complete the purchase
    Then I should see the confirmation


Scenario: Invalid Login
    Given I am on the login page - negative
    When I login with invalid credentials
    Then Login should fail