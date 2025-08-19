const XLSX = require("xlsx");

function read_sheet(workbook_path) {
        // const response =  fetch(workbook_path);
        // const arrayBuffer =  response.arrayBuffer();
        // const data = new Uint8Array(arrayBuffer);

        const workbook = XLSX.readFile(workbook_path);
        /* grab the first sheet's data as a JSON array */
        return XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]],{header:1});
    }

module.exports = read_sheet;