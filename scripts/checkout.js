import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import {loadProducts, loadProductsFetch} from '../data/products.js';
import {loadCart, loadCartFetch} from '../data/cart.js';


async function loadPage() {
    try {
        await Promise.all([
            loadProductsFetch(),
            loadCartFetch()
        ])


    } catch(error) {
        console.error('Unexpected error. Pls try again leter');
    }

    renderOrderSummary();
    renderPaymentSummary();
}
loadPage()

