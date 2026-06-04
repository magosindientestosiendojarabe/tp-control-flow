import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Producto{
  id:number,
  nombre:string,
  precio:number,
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //ejercicio 1
usuarioLogeado: boolean = false;

 login() {
  this.usuarioLogeado=true;
 }

 logOut(){
  this.usuarioLogeado = false;
 }

 productos: Producto[] = [
    {id: 1,nombre: 'botines', precio:50000},
    {id: 2,nombre: 'canilleras', precio:14000},
    {id: 3,nombre: 'medias', precio:8500},
     {id: 4,nombre: 'mochila', precio:85000},

 ]
 //ejercicio 3
  vaciarlista() {
    this.productos=[];
  }

  busqueda:string="";

  get productosFiltradas(): Producto[] {

if (!this.busqueda.trim()) return this.productos;
return this.productos.filter(p =>
p.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
);
}

categoria: string = "electronica";

}

