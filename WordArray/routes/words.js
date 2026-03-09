const express = require('express');
const router = express.Router();
const {readFile, writeFile} = require('fs').promises; //Destructuring
router.get('/', (req, res)=>{
res.send('Word Home Page');
});
router.get('/wotd', async (req, res) =>{
let wordArray = await getWordFromDictionary();
let [word, part, definition] = wordArray;
res.render('wotd',{word:word, part:part, definition:definition});
//Do something with that function up here
});
let getWordFromDictionary = async ()=>{
try{
const data = await readFile('resources/allwords.txt', 'utf8');
let lines = data.split('\n');
let randomNumber = parseInt(Math.random()*lines.length);
let randomLine = lines[randomNumber];
let wordArray = randomLine.split('\t');
console.log(wordArray);
return wordArray;
} catch(err){
console.log("There was an error reading the file:", err);
}
};
module.exports = router;

router.get('/allwords', async (req, res) => {
    try {
        const data = await readFile('resources/allwords.txt', 'utf8');

        let lines = data
            .split('\n')
            .map(line => line.trim())
            .filter(line => line !== '');

        // convert each line into [word, part, definition]
        let words = lines.map(line => {
            let parts = line.split('\t');
            return {
                word: parts[0],
                part: parts[1],
                definition: parts[2]
            };
        });

        // sort alphabetically by word
        words.sort((a, b) => a.word.localeCompare(b.word));

        res.render('allwords', { words });

    } catch (err) {
        console.log(err);
        res.send("Error loading words");
    }
});