import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit';
import { Serviceproduit } from '../service/serviceproduit';

@Component({
  selector: 'app-produits',
  standalone: false,
  templateUrl: './produits.html',
})
export class Produits implements OnInit {
  produits: Produit[] = [];

  constructor(
    private serviceproduit: Serviceproduit,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.serviceproduit.listeProduit().subscribe(data => {
      console.log(data);
      this.produits = data;
      this.changeDetector.markForCheck();
    });
  }

  supprimerProduit(prod: Produit) {
    let conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.serviceproduit.supprimerProduit(prod.id).subscribe(() => {
        console.log('produit supprimé');
        this.SupprimerProduitDuTableau(prod);
        this.changeDetector.markForCheck();
      });
    }
  }

  SupprimerProduitDuTableau(prod: Produit) {
    this.produits.forEach((cur, index) => {
      if (prod.id === cur.id) {
        this.produits.splice(index, 1);
      }
    });
  }
}
