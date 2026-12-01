import fs from 'fs';

function main() {

    const inputFile = process.argv[2];
    const inputArray = fs.readFileSync(inputFile, 'utf8').trim().split('\n').map(a => a.trim());


    const counter = {};
    inputArray.forEach(id => {
        if (counter[id]) {
            counter[id] += 1
        } else {
            counter[id] = 1
        }
    })
  
    const top_ids = Object.entries(counter).sort(([,a], [,b]) => b-a).slice(0, 3)
    const bottom_ids = Object.entries(counter).sort(([,a], [,b]) => a-b).slice(0, 3)

    console.log( "top ids product:", top_ids.reduce(((acc, [a,]) => acc * a), 1))
    console.log( "bottom ids product:", bottom_ids.reduce(((acc, [a,]) => acc * a), 1))

}

main();