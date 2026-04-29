
let calificaciones = [
    {
        Nomal: "Pablo",
        Materia: "historia",
        PrimeraNota: 7,
        SegundaNota: 6,
        TercerNota: 8,
        Promedio: 7,
    },
    {
        Nomal: "jorge",
        Materia: "matematica",
        PrimeraNota: 5,
        SegundaNota: 4,
        TercerNota: 6,
        Promedio: 5,
    },
    {
        Nomal: "Sanchez",
        Materia: "matematica",
        PrimeraNota: 5,
        SegundaNota: 7,
        TercerNota: 6,
        Promedio: 7,
    }
];
document.getElementById('btnMostrar').addEventListener('click',()=> {
    let div =document.getElementById('divTabla');
    let tabla =document.createElement('Table');
    let thead =document.createElement('thead');
    let tbody =document.createElement('tbody');
    let filatitulo =document.createElement('tr');

    let thNom =document.createElement('th');
    thNom.textContent ='Nombre';

    let thMat =document.createElement('th');
    thMat.textContent ='materia';

    let thNot1 =document.createElement('th');
    thNot1.textContent ='primer nota';

    let thNot2 =document.createElement('th');
    thNot2.textContent ='segunda nota';

    let thNot3 =document.createElement('th');
    thNot3.textContent ='tercer nota';

    let thProm =document.createElement('th');
    thProm.textContent ='promedio';

    filatitulo.appendChild(thNom);
    filatitulo.appendChild(thMat);
    filatitulo.appendChild(thNot1);
    filatitulo.appendChild(thNot2);
    filatitulo.appendChild(thNot3);
    filatitulo.appendChild(thProm);
   
    thead.appendChild(filatitulo);
    tabla.appendChild(thead);

    calificaciones.forEach (cali =>{
        let filaDetalle =document.createElement('p');
        let tdNom = document.createElement('th');
        let tdMat = document.createElement('th');
        let tdNot1 = document.createElement('th');
        let tdNot2 = document.createElement('th');
        let tdNot3 = document.createElement('th');
        let tdProm = document.createElement('th');

        tdNom.textContent=cali.Nomal;
        tdMat.textContent=cali.Materia;
        tdNot1.textContent=cali.PrimeraNota;
        tdNot2.textContent=cali.SegundaNota;
        tdNot3.textContent=cali.TercerNota;
        tdProm.textContent=cali.Promedio;

        filaDetalle.appendChild(tdNom)
        filaDetalle.appendChild(tdMat)
        filaDetalle.appendChild(tdNot1)
        filaDetalle.appendChild(tdNot2)
        filaDetalle.appendChild(tdNot3)
        filaDetalle.appendChild(tdProm)

        tbody.appendChild(filaDetalle);
        tabla.appendChild(tbody);
        
    })
    div.appendChild(tabla);
});