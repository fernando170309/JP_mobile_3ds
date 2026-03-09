const frutas = ['jaca', 'manga', 'maracuja']
console.log(frutas)
frutas.push('pessego')
console.log(frutas)
for (const frutas of frutas) {
    console.log(fruta + " removida...")
    frutas.pop()
}