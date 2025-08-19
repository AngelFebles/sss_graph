const { CostOfLivingSituation } = require('../static/script.js');
const fs = require('fs');
const path = require('path');


let sitch  = new CostOfLivingSituation(
            'data/coefficients.xlsx',
            [],
            ['adults', 'infants', 'preschoolers', 'schoolagers', 'teenagers'],
            'data/food_costs.xlsx',
            [],
            'data/housing_cost.xlsx',
            []
        );
sitch.folks = [1, 0, 0, 0, 0];
    sitch.housing_type = 'Efficiency';
    sitch.food_plan = 'Thrifty';



let shouldBe = {
    "Child Care Costs": 0,
    "Transportation Costs": 507.21576168097965,
    "Health Care Costs": 576.2533088393569,
    "Miscellaneous costs": 451.06120669892357,
    "Broadband & Cell Phone": 114.47868786910729,
    "Other Necessities": 336.58582704259436,
    "Taxes": 597.6903375403128,
    "Earned Income Tax Credit (-)": -0.29,
    "Child Care Tax Credit (-)": 0,
    "Child Tax Credit (-)": 0,
    "housing_cost": 788,
    "food_cost": 278.9
}


beforeEach(() => {
    global.fetch = jest.fn((filePath) => {

        const fullPath = path.resolve(__dirname, '../', filePath); 
        const buffer = fs.readFileSync(fullPath);
        return Promise.resolve({
            arrayBuffer: () => Promise.resolve(buffer)
        });
    });
});

afterEach(() => {
    jest.resetAllMocks();
});


test('Get coefficients for family size', async () => {
    const result = await sitch.read_coefficients();
    expect(sitch.family_cost).toStrictEqual(shouldBe);
});