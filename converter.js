'use strict';

/**
 * Flattens a nested object into a single-level object
 * with the keys representing the path to the original value.
 * @param {Object} obj - The object to flatten.
 * @param {string} prefix - The prefix for keys.
 * @returns {Object} - The flattened object.
 */
const flattenObject = (obj, prefix = '') => {
    let result = {};
    for (const key in obj) {
        const value = obj[key];
        const newKey = prefix ? `${prefix}.${key}` : key;
        if (typeof value === 'object' && value !== null) {
            Object.assign(result, flattenObject(value, newKey));
        } else {
            result[newKey] = value;
        }
    }
    return result;
};

/**
 * Converts a JSON object to a CSV string
 * @param {Array|Object} json - The JSON object/array to convert.
 * @returns {string} - The CSV string.
 */
const convertJsonToCsv = (json) => {
    const jsonArray = Array.isArray(json) ? json : [json];
    const flattenedArray = jsonArray.map(flattenObject);

    const headers = Object.keys(flattenedArray[0]);
    const csvRows = [headers.join(',')];

    for (const row of flattenedArray) {
        const values = headers.map(header => {
            const escapedValue = String(row[header] || '').replace(/"/g, '""'); // Escape double quotes
            return \"`"${escapedValue}"`\`; // Enclose in double quotes
        });
        csvRows.push(values.join(','));
    }

    return csvRows.join('\n');
};

// Example usage:
// const jsonData = [{ "name": "John", "details": { "age": 30, "city": "New York" } }, { "name": "Jane", "details": { "age": 25, "city": "Los Angeles" } }];
// console.log(convertJsonToCsv(jsonData));
