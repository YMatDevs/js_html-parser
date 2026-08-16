import fs from 'node:fs';
import DECORATORS from './Decorators.js';
import type { Token } from './tokens.js';

function readFile(file_path: string): string {
    return fs.readFileSync(file_path, 'utf8');
}

function removeSpaces(file_content: string): string[] {
    return file_content.split(/\s+/).filter(Boolean);
}

function splitwithDelimeters(file_content: string[]): string[] {


    return file_content.flatMap(word => 
        word.split(/([{}<>])/).filter(Boolean)
    );
}


function wordToToken(word: string): Token {

    if(word.startsWith('@')) {
        if(!(word in DECORATORS)) throw new Error("Invalid Decorator");

        return { tokenType: 'decorator' }
    }

    return { tokenType: 'identifier' };

}

export function tokeniser(file_path: string) {

    const temp1 = removeSpaces(readFile(file_path));

    const temp2 = splitwithDelimeters(temp1);


    console.log(temp2);
}