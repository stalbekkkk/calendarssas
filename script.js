
let htmlDa = document.getElementById('date')
let objDate = new Date
let date = objDate.getDate()
htmlDa.innerHTML = date


let htmlDay = document.getElementById('day');

let arrayDays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

let day = objDate.getDay();
htmlDay.innerHTML = arrayDays[day];

htmlMonths = document.getElementById('Month')

let arrayMonths = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
]
month = objDate.getMonth()
htmlMonths.innerHTML = arrayMonths[month]


let htmlYear = document.getElementById('Year')
let year = objDate.getFullYear()
htmlYear.innerHTML = year



