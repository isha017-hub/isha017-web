const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'data');
const file = path.join(dir, 'notes.txt');

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(file, 'First line: File created.\n', 'utf8');
console.log('CREATE: file created');

console.log('READ:', fs.readFileSync(file, 'utf8').trim());
fs.appendFileSync(file, 'Second line: Content appended.\n', 'utf8');
console.log('UPDATE/APPEND: content added');
console.log('READ AFTER UPDATE:', fs.readFileSync(file, 'utf8').trim());

fs.unlinkSync(file);
console.log('DELETE: file deleted');
