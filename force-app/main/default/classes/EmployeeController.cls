public with sharing class EmployeeController {
    
    @AuraEnabled //data can be taken using imperative method so no need to use cacheabl=true
    public static List<CompanyEmployee__c> showEmployees(){
        try {
            return [select Name,Compensation__c,CompanyRating__r.Name,CompanyRating__r.Bonus__c from CompanyEmployee__c];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
    @AuraEnabled 
    public static String deleteEmpRating(String emprecid){
        try {
            CompanyEmployee__c cemp=[select Name from CompanyEmployee__c where Id=:emprecid];
            String empname=cemp.Name;
            delete cemp;
            return 'Employee '+empname+' Rating details are deleted from Database';
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

}