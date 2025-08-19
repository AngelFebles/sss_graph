const { CostOfLivingSituation } = require('../static/script.js');
const fs = require('fs');
const path = require('path');

const coefficientsJson = [
    {
        "output": "Child Care Costs",
        "(Intercept)": 0,
        "`Adult(s)`": 0,
        "`Infant(s)`": 1254,
        "`Preschooler(s)`": 1292,
        "`Schoolager(s)`": 774,
        "`Teenager(s)`": 0
    },
    {
        "output": "Transportation Costs",
        "(Intercept)": 454.427739691011,
        "`Adult(s)`": 52.7880219899686,
        "`Infant(s)`": -4.96051596294329,
        "`Preschooler(s)`": 10.2176293321859,
        "`Schoolager(s)`": 10.2176293321861,
        "`Teenager(s)`": 9.71793236248893
    },
    {
        "output": "Health Care Costs",
        "(Intercept)": 482.119034955678,
        "`Adult(s)`": 94.1342738836789,
        "`Infant(s)`": 32.3852975829477,
        "`Preschooler(s)`": 19.6119350045906,
        "`Schoolager(s)`": 33.8600663177214,
        "`Teenager(s)`": 63.4110908487438
    },
    {
        "output": "Miscellaneous costs",
        "(Intercept)": 385.063724646634,
        "`Adult(s)`": 65.9974820522896,
        "`Infant(s)`": 121.045290955668,
        "`Preschooler(s)`": 142.730853813469,
        "`Schoolager(s)`": 99.3283790659942,
        "`Teenager(s)`": 27.1873617499775
    },
    {
        "output": "Broadband & Cell Phone",
        "(Intercept)": 72.2668373431615,
        "`Adult(s)`": 42.2118505259458,
        "`Infant(s)`": 0.0000771264175317773,
        "`Preschooler(s)`": -0.000139077016963409,
        "`Schoolager(s)`": -0.000139077016963411,
        "`Teenager(s)`": -0.000139077016963411
    },
    {
        "output": "Other Necessities",
        "(Intercept)": 312.80121090379,
        "`Adult(s)`": 23.7846161388044,
        "`Infant(s)`": 121.04535887263,
        "`Preschooler(s)`": 142.730799409375,
        "`Schoolager(s)`": 99.3284328870072,
        "`Teenager(s)`": 27.1874516460257
    },
    {
        "output": "Taxes",
        "(Intercept)": 560.4048044782,
        "`Adult(s)`": 37.2855330621128,
        "`Infant(s)`": 604.859764332375,
        "`Preschooler(s)`": 685.951255778855,
        "`Schoolager(s)`": 426.751118693724,
        "`Teenager(s)`": 33.0259743935832
    },
    {
        "output": "Earned Income Tax Credit (-)",
        "(Intercept)": 0,
        "`Adult(s)`": -0.29,
        "`Infant(s)`": 0.34,
        "`Preschooler(s)`": 0.62,
        "`Schoolager(s)`": 0.62,
        "`Teenager(s)`": -2.24
    },
    {
        "output": "Child Care Tax Credit (-)",
        "(Intercept)": 0,
        "`Adult(s)`": 0,
        "`Infant(s)`": -12.15,
        "`Preschooler(s)`": -19.21,
        "`Schoolager(s)`": -19.21,
        "`Teenager(s)`": -14.77
    },
    {
        "output": "Child Tax Credit (-)",
        "(Intercept)": 0,
        "`Adult(s)`": 0,
        "`Infant(s)`": -165.46,
        "`Preschooler(s)`": -158.05,
        "`Schoolager(s)`": -158.05,
        "`Teenager(s)`": -158.05
    }
];

const foodJson = [
    {
        "row.names": "1",
        "housing_type": "Efficiency",
        "housing_cost": 788
    },
    {
        "row.names": "2",
        "housing_type": "One_Bedroom",
        "housing_cost": 901
    },
    {
        "row.names": "3",
        "housing_type": "Two_Bedroom",
        "housing_cost": 1149
    },
    {
        "row.names": "4",
        "housing_type": "Three_Bedroom",
        "housing_cost": 1490
    },
    {
        "row.names": "5",
        "housing_type": "Four_Bedroom",
        "housing_cost": 1814
    }
];

const housingJson = [
    {
        "cost_group": "Thrifty",
        "Adult": "278.9",
        "Infant": "111.6",
        "Preschooler": "175.35",
        "School Age": "226.425",
        "Teenager": "283.55"
    },
    {
        "cost_group": "Low",
        "Adult": "285.0",
        "Infant": "157.4",
        "Preschooler": "168.1",
        "School Age": "266.625",
        "Teenager": "284.25"
    },
    {
        "cost_group": "Moderate",
        "Adult": "351.75",
        "Infant": "177.5",
        "Preschooler": "204.8",
        "School Age": "326.175",
        "Teenager": "347.1"
    },
    {
        "cost_group": "Liberal",
        "Adult": "437.75",
        "Infant": "216.2",
        "Preschooler": "248.8",
        "School Age": "387.7",
        "Teenager": "415.95"
    }
];

let sitch  = new CostOfLivingSituation(
            'data/coefficients.xlsx',
            [],
            ['adults', 'infants', 'preschoolers', 'schoolagers', 'teenagers'],
            'data/food_costs.xlsx',
            [],
            'data/housing_cost.xlsx',
            []
        );

describe('CostOfLivingSituation - read_first_sheet', () => {


    beforeEach(() => {
        // Mock fetch to read the file from disk
        // https://jestjs.io/docs/mock-functions

        // fetch = jest.fn((filePath) => {
            //}
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve
    // https://stackoverflow.com/questions/64818305/simple-fetch-mock-using-typescript-and-jest

        global.fetch = jest.fn((filePath) => {

            const fullPath = path.resolve(__dirname, '../', filePath); 
            const buffer = fs.readFileSync(fullPath);
            return Promise.resolve({
                arrayBuffer: () => Promise.resolve(buffer)
            });
        });
    });


    //Apparently better practice to include this, but works without it.
    afterEach(() => {
        jest.resetAllMocks();
    });

    test('reads coefficients.xlsx correctly', async () => {
        const result = await sitch.read_first_sheet('data/coefficients.xlsx');
        expect(result).toStrictEqual(coefficientsJson);
    });

    test('reads food_costs.xlsx correctly', async () => {
        const result = await sitch.read_first_sheet('data/food_costs.xlsx');
        expect(result).toStrictEqual(housingJson); 
    });

    test('reads housing_cost.xlsx correctly', async () => {
        const result = await sitch.read_first_sheet('data/housing_cost.xlsx');
        expect(result).toStrictEqual(foodJson); 
    });

})