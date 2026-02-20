const inst = Vue.createApp({

    created(){
        this.cargarProductos();
    },

    data(){
        return{
            productos:[],
            busqueda:"",
            categoria:"Todas",
            productoSeleccionado:null
        }
    },

    computed:{

        categorias(){
            const cats = this.productos.map(p=>p.category)
            return [...new Set(cats)]
        },

        productosFiltrados(){
            return this.productos.filter(p=>{

                const nombre =
                    p.title.toLowerCase().includes(this.busqueda.toLowerCase());

                const cat =
                    this.categoria=="Todas" ||
                    p.category==this.categoria;

                return nombre && cat;
            })
        },

        porcentaje(){
            if(this.productos.length==0) return 0
            return (this.productosFiltrados.length*100)/this.productos.length
        }

    },

    methods:{

        cargarProductos(){
            axios.get("https://dummyjson.com/products?limit=30")
            .then(res=>{
                this.productos = res.data.products
            })
        },

        verDetalle(p){
            this.productoSeleccionado = p
        },

        eliminar(id){
            this.productos =
                this.productos.filter(p=>p.id!=id)
        },

        precioFinal(p){
            return (p.price - (p.price*p.discountPercentage/100)).toFixed(2)
        }

    }

});

inst.mount("#contenedor")