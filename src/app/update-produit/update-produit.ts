import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Serviceproduit } from '../service/serviceproduit';
import { ActivatedRoute, Router } from '@angular/router';
import { Produit } from '../model/produit';
import { FormControl, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-update-produit',
  standalone: false,
  styles: ``,
  templateUrl: './update-produit.html',
})
export class UpdateProduit implements OnInit {
  currentProduit = new Produit();
  produitForm: FormGroup<{ id: any; nom: any; prix: any; quantite: any; }>;
  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private produitService: Serviceproduit,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
   /* this.produitService.consulterProduit(this.activatedRoute.snapshot.params['id'])
      .subscribe(prod => {
        this.currentProduit = prod;
        this.changeDetector.markForCheck();
      });*/
      this.produitForm = new FormGroup({
      id: new FormControl(null, [Validators.required]),
      nom: new FormControl(null, [Validators.required]),
      prix: new FormControl(null, [Validators.required, Validators.min(0)]),
      quantite: new FormControl(null, [Validators.required, Validators.min(0)]),
      });



  }

  /*updateProduit() {
    this.produitService.updateProduit(this.currentProduit).subscribe({
      next: () => this.router.navigate(['prod']),
      error: () => alert('Problème lors de la modification !'),
    });
  }*/




}
