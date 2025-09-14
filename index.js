import fs from "fs"

fs.readFile("adatok.txt", "utf8", (err, data) => {
    if(err) {
        console.log("Nem sikerult betölteni :(" + err)
        return
    }
    console.log("Siker: " + data)
})