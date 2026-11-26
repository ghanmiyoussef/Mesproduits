import { Injectable } from '@angular/core';
import { Produit } from '../model/produit';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class Serviceproduit {
    apiUrl: string = 'http://localhost:3000/produits';
    constructor(private http: HttpClient) {}

    listeProduit():Observable<Produit[]> {
        return this.http.get<Produit[]>(this.apiUrl);
    }

    ajouterProduit(prod: Produit): Observable<Produit> {
        return this.http.post<Produit>(this.apiUrl, prod, httpOptions);
    }

    supprimerProduit(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`, httpOptions);
    }

    consulterProduit(id: number): Observable<Produit> {
        return this.http.get<Produit>(`${this.apiUrl}/${id}`);
    }

    updateProduit(prod: Produit): Observable<Produit> {
        return this.http.put<Produit>(`${this.apiUrl}/${prod.id}`, prod, httpOptions);
    }
}
