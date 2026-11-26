import { Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit';
import { Serviceproduit } from '../service/serviceproduit';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-add-produits',
  standalone: false,
  templateUrl: './add-produits.html',
})
export class AddProduits implements OnInit {
  newProduit = new Produit();
  service: any;

  constructor(private serviceproduit: Serviceproduit, private router: Router) {}

  ngOnInit(): void {}

 /* addProduit() {
    this.serviceproduit.ajouterProduit(this.newProduit).subscribe(prod => {
      console.log(prod);
      this.router.navigate(['prod']);
    });
  }*/
add(f:NgForm)
{
let produit=f.value
this.service.ajouterProduit(produit).subscribe((data: any)=>
{alert("ajout avec succes") }
);
this.router.navigate(['/produit']).then(()=>{window.location.reload()})
}

}
