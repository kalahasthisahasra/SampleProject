public with sharing class ContactController {
    
    @AuraEnabled
    public static Contact loadContact(String ifname, String ilname, String iemail){
        try {
            Contact con=new Contact(FirstName=ifname, LastName=ilname, Email=iemail);
            
            insert con;
            Contact conrec = [select FirstName,LastName,Email from Contact where Id=:con.Id];


            return conrec;

        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}