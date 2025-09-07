let inputid = document.getElementById("date")
inputid.max = new Date().toISOString().split("T")[0]
let answer=document.getElementById("answer")

function calage() {
  let birthdate = new Date(inputid.value)

  let m1 = birthdate.getMonth() + 1
  let d1 = birthdate.getDate()
  let y1 = birthdate.getFullYear()

  let todaydate = new Date()
  let m2 = todaydate.getMonth() + 1
  let d2 = todaydate.getDate()
  let y2 = todaydate.getFullYear()

  let d3, m3, y3
  y3 = y2 - y1

  if (m2 >= m1) {
    m3 = m2 - m1
  }
  else {
    y3--
    m3 = 12 + m2 - m1
  }

  if (d2 >= d1) {
    d3 = d2 - d1
  }
  else {
    m3--
    d3 = getdays(y1, m1) + d2 - d1
  }

  if (m3 < 0) {
    m3 = 11
    y3--
  }

  answer.innerHTML=`You are <span>${y3}</span> years, <span>${m3}</span> months and <span>${d3}</span> days old`

}

function getdays(year, month) {
  return new Date(year, month, 0).getDate()
}