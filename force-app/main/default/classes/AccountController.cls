public with sharing class AccountController {
    
    @AuraEnabled(cacheable=true)
    public static List<Account> showAccounts(){
        try {
            return [select Name,Type,Phone from Account where Type<>'' and Phone<>''];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    @AuraEnabled(cacheable=true)
    public static List<Account> showAccountsByType(string iType){
        try {
            return [select Name,Type,Phone from Account where Type<>'' and Phone<>'' and Type=:iType];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}