const factorialOfNumber = require('../factorial/index')
const ratioOfTwoNumbers = require('../ratio/index')

function ratioAndFactorial(num1, num2, num3) {
  return {
    ratio: ratioOfTwoNumbers(num1, num2),
    factorial: factorialOfNumber(num3),
  }
}

module.exports = ratioAndFactorial
