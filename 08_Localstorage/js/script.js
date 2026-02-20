
const ap1= Vue.createApp({
data() {
    return {
        inventario: [
            {nombre: 'Orquideas Silvestres', peso: 0.5 },
            {nombre: 'Crisantemos blancos', peso: 1.2 }
        ],
        nuevoItem:{nombre:'', peso:null},
        seleccionados:[],
       
    }
},
methods: {
    agregarItem(){
        if(this.nuevoItem.nombre &&this.nuevoItem.peso){
            this.inventario.push({...this.nuevoItem});
            this.nuevoItem={nombre:'', peso:null}
        }   
    },
    
    seleccionarItem(item){
            this.seleccionados.push(item)
    },
    
}

});
ap1.mount('#app');