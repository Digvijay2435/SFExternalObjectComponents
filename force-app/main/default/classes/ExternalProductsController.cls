public with sharing class ExternalProductsController {

    @AuraEnabled(cacheable=true)
    public static List<Product__x> getExternalProducts(Integer pageSize, Integer pageNumber){
        return [Select Id, Id__c, ImageUrl__c, Name__c, Price__c, Rating__c, ReviewsCount__c, StockQuantity__c, Brand__c, Category__c, ColorsAvailable__c, Currency__c, Description__c, ExternalId, Features__c From Product__x];
    }

    @AuraEnabled
    public static Product__x getExpternalProductInfo(String recordId){
        try {
            return [Select Id, Id__c, ImageUrl__c, Name__c, Price__c, Rating__c, ReviewsCount__c, StockQuantity__c, Brand__c, Category__c, ColorsAvailable__c, Currency__c, Description__c, ExternalId, Features__c From Product__x where id =: recordId LIMIT 1];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

}