function mergeCustomerData(customerData1, m, customerData2, n) {
    let i = m - 1;
    let j = n - 1;
    let k = m + n - 1;

    while (i >= 0 && j >= 0) {
        if (customerData1[i] > customerData2[j]) {
            customerData1[k] = customerData1[i]; 
            i--;
        } else {
            customerData1[k] = customerData2[j]; 
            j--;
        }
        k--;
    }

    while (j >= 0) {
        customerData1[k] = customerData2[j];
        j--; k--;
    }
}

module.exports = mergeCustomerData;