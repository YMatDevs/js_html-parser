import fs from 'node:fs';
import DECORATORS from './Decorators.js';
function readFile(file_path) {
    return fs.readFileSync(file_path, 'utf8');
}
function removeSpaces(file_content) {
    return file_content.split(/\s+/).filter(Boolean);
}
function splitwithDelimeters(file_content) {
    return file_content.flatMap(word => word.split(/([{}<>])/).filter(Boolean));
}
function wordToToken(word) {
    if (word.startsWith('@')) {
        if (!(word in DECORATORS))
            throw new Error("Invalid Decorator");
        return { tokenType: 'decorator' };
    }
    return { tokenType: 'identifier' };
}
export function tokeniser(file_path) {
    const temp1 = removeSpaces(readFile(file_path));
    const temp2 = splitwithDelimeters(temp1);
    console.log(temp2);
}
//# sourceMappingURL=tokeniser.js.map