const mergeCustomerData = require('./mergingcustomerdata');

describe('Customer Data Merge', () => {
    
    test('Example 1 from prompt', () => {
        const cd1 = [101,104,107,0,0,0];
        const cd2 = [102,105,108];
        mergeCustomerData(cd1, 3, cd2, 3);
        expect(cd1).toEqual([101,102,104,105,107,108]);
    });

    test('Interleaved IDs', () => {
        const cd1 = [1,4,7,0,0,0];
        const cd2 = [2,3,6];
        mergeCustomerData(cd1, 3, cd2, 3);
        expect(cd1).toEqual([1,2,3,4,6,7]);
    });

    test('All cd2 > cd1', () => {
        const cd1 = [10,20,30,0,0,0];
        const cd2 = [40,50,60];
        mergeCustomerData(cd1, 3, cd2, 3);
        expect(cd1).toEqual([10,20,30,40,50,60]);
    });

    test('n=0 empty cd2', () => {
        const cd1 = [103];
        const cd2 = [];
        mergeCustomerData(cd1, 1, cd2, 0);
        expect(cd1).toEqual([103]);
    });


    test('m=0 empty cd21', () => {
        const cd1 = [0,0,0];
        const cd2 = [5,6,7];
        mergeCustomerData(cd1, 0, cd2, 3);
        expect(cd1).toEqual([5,6,7]);
    });

    test('Duplicates across arrays', () => {
        const cd1 = [100,100,0,0];
        const cd2 = [100,101];
        mergeCustomerData(cd1, 2, cd2, 2);
        expect(cd1).toEqual([100,100,100,101]);
    });
});