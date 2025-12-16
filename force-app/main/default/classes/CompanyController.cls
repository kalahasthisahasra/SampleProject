public with sharing class CompanyController {
    @AuraEnabled(cacheable=true)
    public static List<CompanyRating__c> showRatings(){
        try {
            return [select Name,Description__c,Bonus__c from CompanyRating__c];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}