import { LightningElement , track, wire} from 'lwc'; 
import { NavigationMixin } from 'lightning/navigation';
import getExternalProducts from '@salesforce/apex/ExternalProductsController.getExternalProducts';

export default class ExternalProducts extends NavigationMixin(LightningElement) {

    @track products;

    @wire(getExternalProducts)
    getProducts({data,error}){
        if(data){
            this.products = data;
            console.log('Products: ', JSON.stringify(this.products));
        }
        else{
            console.error('Error in getting products: ', error);
        }
    }

    openProductDetails(event){
        let recordId = event.currentTarget.dataset.id;
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: recordId,
                objectApiName: 'Product__x',
                actionName: 'view'
            },
        });
    }

    viewProductDetails(event){
        let recordId = event.currentTarget.dataset.id;

        this[NavigationMixin.Navigate]({
            type: 'standard__component',
            attributes: {
                componentName: 'c__displayExternalProducts',
            },
            state: {
                c__recordId: recordId
            }
        });
    }

}