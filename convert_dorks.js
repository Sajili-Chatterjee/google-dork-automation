const fs = require("fs");
const xml2js = require("xml2js");

fs.readFile("ghdb.xml", (err, data) => {

    if (err) {
        console.error("Error reading XML file:", err);
        return;
    }

    xml2js.parseString(data, (err, result) => {

        if (err) {
            console.error("XML parse error:", err);
            return;
        }

        let dorks = [];

        // GHDB structure
        if(result && result.ghdb && result.ghdb.entry){

            result.ghdb.entry.forEach(item => {

                if(item.query && item.query[0]){
                    dorks.push(item.query[0]);
                }

            });

        }

        fs.writeFileSync(
            "dorks.json",
            JSON.stringify({ ghdb: dorks }, null, 2)
        );

        console.log("dorks.json created successfully");
        console.log("Total dorks extracted:", dorks.length);

    });

});