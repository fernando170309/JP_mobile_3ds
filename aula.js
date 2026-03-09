const time = ["um", "dois"]

time [5]
time [6] = "tres"

for (const jogador of time) {
  if (jogador != undefined)
    console.log(jogador)
}

console.log(time)
console.log(time[1])