import { LightningElement ,wire} from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';
import getExpternalProductInfo from '@salesforce/apex/ExternalProductsController.getExpternalProductInfo';

export default class DisplayExternalProducts extends LightningElement {
    recordId;
    product;

    @wire(CurrentPageReference)
    getPageReferenceParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.state.c__recordId;
        }

        if(this.recordId){
            getExpternalProductInfo({recordId: this.recordId})
            .then(data => {
                this.product = data;
                console.log('Product Info: ', JSON.stringify(this.product));
            })
            .catch(error => {
                console.error('Error in getting products: ', error);
            });
        }
    }
}