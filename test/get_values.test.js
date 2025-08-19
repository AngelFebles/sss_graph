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



let shouldBe = 788;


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


test('Get Housing Cost for family size', async () => {
    const result = await sitch.read_housing_plans();
    expect(result).toBeCloseTo(shouldBe);
});