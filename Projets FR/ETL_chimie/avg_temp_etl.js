const fs = require('fs');
const { parse } = require('path');

function extractFromCSV(filePath) {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lines = fileContent.trim().split('\n');
    const dataLines = lines.slice(1);

    return dataLines.map(line => {
        const columns = line.split(',');
        const parsedTemp = columns[1] === '' ? null : Number(columns[1]);

        return {
            id: columns[0].trim(),
            tempC: parsedTemp,
            ph: Number(columns[2]),
            status: columns[3].trim()
        };
    });
}

function processChemicalData(data) {
    const cleanRows = data
        .filter(row => row.tempC !== null && row.tempC > -273.15 && row.ph >= 0 && row.ph <= 14)
        .map(row => ({
            reactorId: row.id,
            temperatureK: Number((row.tempC + 273.15).toFixed(2)),
            phLevel: row.ph,
            alert: row.ph < 4.0 ? "DANGER: ACID" : "NORMAL"
        }));

    const groupedTemps = cleanRows.reduce((acc, item) => {
        if (!acc[item.reactorId]) {
            acc[item.reactorId] = { sumK: 0, count: 0 };
        }
        acc[item.reactorId].sumK += item.temperatureK;
        acc[item.reactorId].count += 1;
        return acc;
    }, {});

    const 
}