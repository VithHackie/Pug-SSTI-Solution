const noUseOfCatenation = require("./no-use-of-catenation")
const noUseOfReplace = require("./no-use-of-replace")

module.exports = {
    rules : {
        'no-use-of-replace' : noUseOfReplace,
        'no-use-of-catenation' : noUseOfCatenation
    }
}
