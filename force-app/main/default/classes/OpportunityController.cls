public with sharing class OpportunityController {
    
    @AuraEnabled
    public static List<Opportunity> showOpps(){
        try {
            return [select Name,StageName,Amount from Opportunity where StageName='Closed Won'];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

}